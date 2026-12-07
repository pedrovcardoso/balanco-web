import unittest

import pandas as pd

from scripts.sigplan import bases, execucao
from scripts.sigplan.config import BASES


class SigplanTest(unittest.TestCase):
    def base_programas(self, anos):
        linha = {coluna: "" for coluna in BASES["programas"]["colunas"]}
        linha["Código do Programa"] = "1"
        linha.update({f"Previsão Orçamentária {ano}": "1.234,50" for ano in anos})
        # A origem repete o programa para cada ODS.
        return pd.DataFrame([linha, linha], dtype="string")

    def test_anos_vem_do_cabecalho_e_metas_nao_duplicam(self):
        cadastro, metas, ignoradas = bases.transformar("programas", self.base_programas([2031, 2032]))
        self.assertEqual(len(cadastro), 2)
        self.assertEqual(metas.ano.tolist(), [2031, 2032])
        self.assertEqual(metas.vr_meta_orcamentaria.tolist(), [1234.5, 1234.5])
        self.assertEqual(ignoradas, [])

    def test_coluna_ausente_interrompe_a_carga(self):
        bruto = self.base_programas([2031]).drop(columns="Objetivo")
        with self.assertRaises(bases.BaseInvalida):
            bases.transformar("programas", bruto)

    def test_relatorio_de_outro_ano_e_rejeitado(self):
        with self.assertRaises(execucao.RelatorioInvalido):
            execucao.extrair("<p>Ano de Referência: 2025</p>", 1, 2026, 12, "url")


if __name__ == "__main__":
    unittest.main()
