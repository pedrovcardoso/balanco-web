"""Visão por áreas temáticas: orçamento (SIGPLAN) e entregas noticiadas (Agência Minas).

Para mudar o que entra em cada área, edite AREAS: `funcoes` são as funções
orçamentárias (tb_sigplan_acoes.funcao_desc) e `temas` as categorias da Agência Minas.
"""

from __future__ import annotations

import json
import re
from urllib.parse import quote

AREAS = [
    {"id": "saude", "nome": "Saúde", "funcoes": ["SAÚDE"], "temas": ["Saúde"]},
    {"id": "educacao", "nome": "Educação", "funcoes": ["EDUCAÇÃO"], "temas": ["Educação", "Ensino Superior"]},
    {"id": "assistencia-social", "nome": "Assistência social",
     "funcoes": ["ASSISTÊNCIA SOCIAL", "DIREITOS DA CIDADANIA", "HABITAÇÃO", "TRABALHO"],
     "temas": ["Social", "Direitos Humanos"]},
    {"id": "seguranca", "nome": "Segurança", "funcoes": ["SEGURANÇA PÚBLICA"], "temas": ["Segurança", "Defesa Civil"]},
    {"id": "infraestrutura", "nome": "Infraestrutura",
     "funcoes": ["TRANSPORTE", "SANEAMENTO", "URBANISMO", "ENERGIA"], "temas": ["Infraestrutura"]},
    {"id": "meio-ambiente", "nome": "Meio ambiente", "funcoes": ["GESTÃO AMBIENTAL"], "temas": ["Meio Ambiente"]},
    {"id": "economia", "nome": "Economia",
     "funcoes": ["AGRICULTURA", "COMÉRCIO E SERVIÇOS", "CIÊNCIA E TECNOLOGIA", "INDÚSTRIA", "ORGANIZAÇÃO AGRÁRIA"],
     "temas": ["Desenvolvimento Econômico", "Agropecuária", "Trabalho", "Turismo"]},
    {"id": "cultura-esporte-lazer", "nome": "Cultura, esporte e lazer",
     "funcoes": ["CULTURA", "DESPORTO E LAZER"], "temas": ["Cultura", "Esportes"]},
]

ULTIMO_ANO = "(SELECT MAX(ano) FROM tb_sigplan_execucao)"
# Função de cada ação; prefere a versão vigente quando a ação aparece duplicada.
FUNCAO_DA_ACAO = (
    "SELECT programa_cod, acao_cod, uo_acao_cod, "
    "COALESCE(MAX(CASE WHEN is_deleted_acao = 0 THEN funcao_desc END), MAX(funcao_desc)) AS funcao "
    "FROM tb_sigplan_acoes GROUP BY programa_cod, acao_cod, uo_acao_cod"
)
PSEUDO_MUNICIPIO = 3199900
# Notícia que relata algo entregue e cita valor.
ENTREGA = r"(inaugur|entreg|nova|novo|amplia|conclu|reform|investimento)"
AGENCIA_ARQUIVOS = "https://www.agenciaminas.mg.gov.br/api/files/"
SIGLAS = {"SUS", "FHEMIG", "FUNED", "IPSEMG", "UEMG", "UNIMONTES", "MG", "SAMU", "DER", "PPAG",
          "CEMIG", "COPASA", "EPAMIG", "EMATER", "IMA", "IEF", "FEAM", "IGAM", "PCMG", "PMMG",
          "CBMMG", "SEDESE", "SEE", "SES", "BDMG", "UTI", "IAG", "TI", "EJA"}


def _frase(texto: str | None) -> str:
    """'POLÍTICA DE ATENÇÃO HOSPITALAR (Ação com meta...)' -> 'Política de atenção hospitalar'."""
    texto = re.sub(r"\s*\(.*?\)\s*$", "", (texto or "").strip())
    palavras = [p if p.strip("-–,.") in SIGLAS else p.lower() for p in texto.split()]
    frase = " ".join(palavras).replace("minas gerais", "Minas Gerais")
    return frase[:1].upper() + frase[1:]


def _regiao(nome: str) -> str:
    nome = nome.replace("Região Intermediária de ", "").replace("Juíz", "Juiz")
    return "Todo o estado" if nome == "Estadual" else nome


def _imagem(arquivo: str | None, largura: int) -> str | None:
    return f"{AGENCIA_ARQUIVOS}{quote(arquivo)}?w={largura}&format=webp" if arquivo else None


async def areas(db, area_id: str | None = None, limite_entregas: int = 0) -> dict:
    """Todas as áreas (visão geral) ou só `area_id`, com até `limite_entregas` notícias."""
    selecionadas = [a for a in AREAS if area_id in (None, a["id"])]
    funcoes = {f: a["id"] for a in selecionadas for f in a["funcoes"]}
    resultado = {
        a["id"]: {"id": a["id"], "nome": a["nome"], "valorExecutado": 0.0, "valorPrevisto": 0.0,
                  "quantidadeAcoes": 0, "acoes": [], "regioes": {}, "quantidadeNoticias": 0,
                  "noticiasComValor": 0, "entregas": []}
        for a in selecionadas
    }

    acoes = await db.fetch_all(
        "SELECT a.funcao, e.acao_desc, e.uo_desc, e.orcamentario_executado AS executado, "
        "e.orcamentario_programado_ppag AS previsto, e.produto_unidade_medida AS produto, "
        "e.fisico_executado AS fisico "
        f"FROM tb_sigplan_execucao e JOIN ({FUNCAO_DA_ACAO}) a "
        "ON a.programa_cod = e.programa_cod AND a.acao_cod = e.acao_cod AND a.uo_acao_cod = e.uo_cod "
        f"WHERE e.is_total = 1 AND e.ano = {ULTIMO_ANO} ORDER BY e.orcamentario_executado DESC"
    )
    for linha in acoes:
        area = resultado.get(funcoes.get(linha["funcao"]))
        if not area:
            continue
        executado, previsto = float(linha["executado"] or 0), float(linha["previsto"] or 0)
        area["valorExecutado"] += executado
        area["valorPrevisto"] += previsto
        area["quantidadeAcoes"] += 1
        if len(area["acoes"]) < 5 and executado > 0:
            area["acoes"].append({
                "nome": _frase(linha["acao_desc"]),
                "orgao": _frase(linha["uo_desc"]),
                "valorExecutado": executado,
                "valorPrevisto": previsto,
                "entregaQuantidade": float(linha["fisico"]) if linha["fisico"] else None,
                "entregaUnidade": _frase(linha["produto"]).lower() or None,
            })

    regioes = await db.fetch_all(
        "SELECT a.funcao, e.regiao, SUM(e.orcamentario_executado) AS valor "
        f"FROM tb_sigplan_execucao e JOIN ({FUNCAO_DA_ACAO}) a "
        "ON a.programa_cod = e.programa_cod AND a.acao_cod = e.acao_cod AND a.uo_acao_cod = e.uo_cod "
        f"WHERE e.is_total = 0 AND e.ano = {ULTIMO_ANO} GROUP BY a.funcao, e.regiao"
    )
    for linha in regioes:
        area = resultado.get(funcoes.get(linha["funcao"]))
        if area:
            nome = _regiao(linha["regiao"])
            area["regioes"][nome] = area["regioes"].get(nome, 0.0) + float(linha["valor"] or 0)

    # Municípios atendidos: localizadores das ações da área que tiveram execução no ano.
    # Códigos 31999xx são "Diversos municípios" (estadual ou regional) e ficam de fora.
    atendidos = await db.fetch_all(
        "SELECT DISTINCT a.funcao, l.municipio_ibge_cod AS municipio "
        f"FROM tb_sigplan_localizadores l JOIN ({FUNCAO_DA_ACAO}) a "
        "ON a.programa_cod = l.programa_cod AND a.acao_cod = l.acao_cod AND a.uo_acao_cod = l.uo_acao_cod "
        "JOIN (SELECT DISTINCT programa_cod, acao_cod, uo_cod FROM tb_sigplan_execucao "
        f"      WHERE is_total = 1 AND ano = {ULTIMO_ANO} AND orcamentario_executado > 0) e "
        "ON e.programa_cod = l.programa_cod AND e.acao_cod = l.acao_cod AND e.uo_cod = l.uo_acao_cod "
        f"WHERE l.is_deleted_localizador = 0 AND l.municipio_ibge_cod < {PSEUDO_MUNICIPIO}"
    )
    municipios_area: dict[str, set] = {}
    for linha in atendidos:
        area_id_linha = funcoes.get(linha["funcao"])
        if area_id_linha:
            municipios_area.setdefault(area_id_linha, set()).add(linha["municipio"])
    total = await db.fetch_one(
        "SELECT COUNT(DISTINCT municipio_ibge_cod) AS n FROM tb_sigplan_localizadores "
        f"WHERE municipio_ibge_cod < {PSEUDO_MUNICIPIO}")
    for area in resultado.values():
        area["municipiosAtendidos"] = len(municipios_area.get(area["id"], ()))
        area["totalMunicipios"] = int(total["n"] or 0) if total else 0

    try:
        for a in selecionadas:
            temas = json.dumps(a["temas"], ensure_ascii=False)
            contagem = await db.fetch_one(
                "SELECT COUNT(*) AS total, "
                "SUM(INSTR(corpo_texto, 'R$') > 0) AS comValor "
                "FROM tb_noticias WHERE JSON_OVERLAPS(categorias, %s)", (temas,))
            entregas = [] if not limite_entregas else await db.fetch_all(
                "SELECT titulo, subtitulo, url, publicado_em, imagem_arquivo FROM tb_noticias "
                "WHERE JSON_OVERLAPS(categorias, %s) AND INSTR(corpo_texto, 'R$') > 0 "
                "AND titulo REGEXP %s ORDER BY publicado_em DESC LIMIT %s", (temas, ENTREGA, limite_entregas))
            area = resultado[a["id"]]
            area["quantidadeNoticias"] = int(contagem["total"] or 0)
            area["noticiasComValor"] = int(contagem["comValor"] or 0)
            area["entregas"] = [
                {"titulo": n["titulo"].strip(), "subtitulo": n["subtitulo"], "url": n["url"],
                 "data": n["publicado_em"].date().isoformat(),
                 "imagem": _imagem(n["imagem_arquivo"], 600),
                 "imagemGrande": _imagem(n["imagem_arquivo"], 1200)}
                for n in entregas
            ]
    except Exception as err:  # tb_noticias ainda não carregada: a área segue só com o orçamento
        print(f"[balanco_dados] Notícias indisponíveis: {err}")

    lista = []
    for area in resultado.values():
        area["regioes"] = [
            {"regiao": nome, "valorExecutado": valor}
            for nome, valor in sorted(area["regioes"].items(), key=lambda item: -item[1])
        ]
        lista.append(area)
    ano = await db.fetch_one(f"SELECT {ULTIMO_ANO} AS ano")
    return {"ano": ano["ano"] if ano else None, "areas": lista}
