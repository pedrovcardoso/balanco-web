"""Importa os dados do SIGPLAN para o MySQL.

Uso, a partir da pasta backend:

    python -m scripts.sigplan                  # planejamento + execução do ano atual
    python -m scripts.sigplan --ano 2025 2026  # execução de anos específicos
    python -m scripts.sigplan --simular        # baixa e valida sem tocar no banco
"""

from __future__ import annotations

import argparse
import sys
from datetime import date

from . import bases, execucao
from .config import BASES, TABELA_ERROS, TABELA_EXECUCAO


def argumentos(argv=None):
    p = argparse.ArgumentParser(prog="python -m scripts.sigplan", description=__doc__,
                                formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--ano", type=int, nargs="+", default=[date.today().year],
                   help="exercício(s) da execução (padrão: ano atual)")
    p.add_argument("--mes", type=int, default=12, choices=range(1, 13), metavar="1-12",
                   help="mês-limite da execução (padrão: 12)")
    p.add_argument("--apenas", choices=["planejamento", "execucao"])
    p.add_argument("--simular", action="store_true", help="não conecta nem grava no banco")
    p.add_argument("--usar-cache", action="store_true",
                   help="reprocessa os arquivos já baixados em backend/data/sigplan")
    p.add_argument("--aceitar-parcial", action="store_true",
                   help="grava a execução mesmo com programas faltando")
    return p.parse_args(argv)


def main(argv=None) -> int:
    args = argumentos(argv)
    banco = None
    if not args.simular:
        from . import banco
        print(f"Banco de destino: {banco.destino()}")
        banco.conectar().close()  # falha cedo, antes de vários minutos de download

    nomes = ["localizadores"] if args.apenas == "execucao" else list(BASES)
    tabelas, programas = {}, []
    for nome in nomes:
        print(f"[planejamento] {nome}")
        cadastro, metas, ignoradas = bases.transformar(
            nome, bases.ler(bases.baixar(nome, args.usar_cache))
        )
        if cadastro.empty:
            raise bases.BaseInvalida(f"{nome}: a origem veio sem linhas.")
        if ignoradas:
            print(f"  AVISO: colunas novas não importadas (ver config.py): {ignoradas}")
        anos = sorted(metas.ano.unique().tolist())
        print(f"  {len(cadastro):,} linhas | metas de {anos[0]} a {anos[-1]}")
        tabelas[BASES[nome]["tabela"]] = cadastro
        tabelas[BASES[nome]["tabela"] + "_metas"] = metas
        if nome == "localizadores":
            programas = sorted(cadastro.programa_cod.dropna().unique().tolist())

    if args.apenas != "execucao" and banco:
        banco.substituir_tabelas(tabelas)
        print(f"Planejamento gravado em {len(tabelas)} tabelas.")
    if args.apenas == "planejamento":
        return 0

    incompletos = []
    for ano in args.ano:
        anteriores = banco.programas_carregados(TABELA_EXECUCAO, ano) if banco else set()
        # Inclui programas já carregados que tenham saído da base de planejamento atual.
        dados, erros = execucao.coletar(
            sorted(set(programas) | anteriores), ano, args.mes, args.usar_cache
        )
        for erro in erros.itertuples():
            print(f"  {erro.tipo}: programa {erro.programa_cod:04d} ({erro.erro})")
        if dados.empty:
            print(f"{ano}: nenhuma linha coletada; dados existentes preservados.")
            incompletos.append(ano)
            continue

        total = dados[dados.is_total].orcamentario_executado.sum()
        print(f"{ano}: {dados.programa_cod.nunique()} programas, {len(dados):,} linhas, "
              f"R$ {total:,.2f} executados")
        if diferentes := execucao.divergencias(dados):
            print(f"  AVISO: {diferentes} ações com soma das regiões diferente do total.")

        falhas = int((erros.tipo == execucao.FALHA).sum())
        sumidos = anteriores - set(dados.programa_cod.tolist())
        if (falhas or sumidos) and not args.aceitar_parcial:
            print(f"{ano}: NÃO gravado ({falhas} falhas; programas já carregados que não "
                  f"voltaram: {sorted(sumidos)}). Tente de novo ou use --aceitar-parcial.")
            incompletos.append(ano)
            continue
        if banco:
            banco.substituir_ano(TABELA_EXECUCAO, dados, ano)
            banco.substituir_ano(TABELA_ERROS, erros, ano)
            print(f"{ano}: gravado em {TABELA_EXECUCAO}.")

    if args.simular:
        print("Simulação: nada foi gravado no banco.")
    return 1 if incompletos else 0


if __name__ == "__main__":
    sys.exit(main())
