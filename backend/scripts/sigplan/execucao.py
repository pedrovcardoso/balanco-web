"""Coleta da execução regionalizada (um relatório HTML por programa)."""

from __future__ import annotations

import hashlib
import html
import re
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from urllib.parse import urlencode

import pandas as pd
import requests
from bs4 import BeautifulSoup
from tqdm.auto import tqdm

from .config import DATA_DIR, URL_EXECUCAO
from .http import sessao

TENTATIVAS = 4
SIMULTANEOS = 6

# Situações de um programa que não retornou linhas.
FALHA = "FALHA"                  # rede ou layout: a coleta está incompleta
SEM_RELATORIO = "SEM_RELATORIO"  # o SIGPLAN responde 500 se o programa não existe no ano
SEM_DADOS = "SEM_DADOS"

VALORES = [
    "fisico_programado_ppag", "fisico_executado", "fisico_execucao_pct",
    "fisico_analise_vertical_pct", "orcamentario_programado_ppag",
    "orcamentario_executado", "orcamentario_execucao_pct",
    "orcamentario_analise_vertical_pct",
]
INTEIROS = ["ano", "mes_bimestre", "programa_cod", "acao_cod", "iag_cod", "uo_cod"]
COLUNAS_ERRO = ["ano", "programa_cod", "url", "tipo", "tentativas_realizadas", "erro", "dt_carga"]


class RelatorioInvalido(RuntimeError):
    pass


def limpar(valor) -> str | None:
    if valor is None:
        return None
    texto = html.unescape(str(valor)).replace("\xa0", " ")
    return re.sub(r"\s+", " ", texto).strip() or None


def numero_br(valor) -> float | None:
    texto = limpar(valor)
    if texto is None:
        return None
    texto = texto.replace("R$", "").replace("%", "").replace(" ", "")
    try:
        return float(texto.replace(".", "").replace(",", "."))
    except ValueError:
        return None


def _codigo_descricao(valor):
    texto = limpar(valor)
    if not texto:
        return None, None
    achado = re.match(r"^(\d+)\s*-\s*(.*)$", texto)
    return (int(achado.group(1)), achado.group(2)) if achado else (None, texto)


def _texto(elemento) -> str:
    return limpar(elemento.get_text(" ", strip=True)) or ""


def _apos_rotulo(tabela, rotulo: str) -> str | None:
    if tabela is None:
        return None
    for linha in tabela.find_all("tr"):
        textos = [_texto(c) for c in linha.find_all(["td", "th"], recursive=False)]
        for posicao, texto in enumerate(textos):
            if rotulo.lower() in texto.lower():
                return next((t for t in textos[posicao + 1:] if t), None)
    return None


def _tabela_de_valores(meta):
    atual = meta
    for _ in range(6):
        atual = atual.find_next("table") if atual else None
        if atual and "Programado PPAG" in _texto(atual) and "Orçamentário" in _texto(atual):
            return atual.find_next("table")
    return None


def extrair(conteudo: str, programa: int, ano: int, mes: int, url: str) -> list[dict]:
    soup = BeautifulSoup(conteudo, "html.parser")
    pagina = _texto(soup)

    achado_ano = re.search(r"Ano de Referência:\s*(\d{4})", pagina, re.I)
    if achado_ano and int(achado_ano.group(1)) != ano:
        raise RelatorioInvalido(f"relatório de {achado_ano.group(1)}, esperado {ano}")
    achado_emissao = re.search(r"Emitido em:\s*(\d{1,2}/\d{1,2}/\d{4})", pagina, re.I)
    emitido_em = datetime.strptime(achado_emissao.group(1), "%d/%m/%Y") if achado_emissao else None

    programa_desc = None
    for negrito in soup.find_all(["strong", "b"]):
        if _texto(negrito) == "Programa:":
            celula = negrito.find_parent("td")
            vizinha = celula.find_next_sibling("td") if celula else None
            programa_desc = _codigo_descricao(_texto(vizinha))[1] if vizinha else None
            break

    registros = []
    for bloco in soup.find_all("table"):
        achado = re.match(r"^Ação:\s*(\d+)\s*-\s*(.*?)(?=\s+IAG:|$)", _texto(bloco), re.I)
        if not achado:
            continue
        acao_cod = int(achado.group(1))
        iag = re.search(r"IAG:\s*(\d+)", _texto(bloco), re.I)
        meta = bloco.find_next("table")
        uo_cod, uo_desc = _codigo_descricao(_apos_rotulo(meta, "Unidade Orçamentária Responsável:"))
        valores = _tabela_de_valores(meta)

        linhas = []
        for linha in valores.find_all("tr") if valores else []:
            celulas = [_texto(c) for c in linha.find_all("td", recursive=False)]
            if len(celulas) != 9:
                continue
            regiao = celulas[0]
            if not regiao or regiao.lower() == "regiões" or regiao.lower().startswith("fonte:"):
                continue
            chave = "|".join([str(ano), f"{programa:04d}", f"{acao_cod:04d}",
                              f"{uo_cod:04d}" if uo_cod else "", regiao])
            linhas.append({
                "chave_relatorio": hashlib.sha256(chave.encode()).hexdigest(),
                "ano": ano,
                "mes_bimestre": mes,
                "programa_cod": programa,
                "programa_desc": programa_desc,
                "acao_cod": acao_cod,
                "acao_desc": limpar(achado.group(2)),
                "iag_cod": int(iag.group(1)) if iag else None,
                "uo_cod": uo_cod,
                "uo_desc": uo_desc,
                "ua_nome": _apos_rotulo(meta, "Unidade Administrativa Responsável:"),
                "publico_alvo": _apos_rotulo(meta, "Público Alvo:"),
                "produto_unidade_medida": _apos_rotulo(meta, "Produto (unidade de medida):"),
                "regiao": regiao,
                "is_total": regiao.lower() == "total",
                **{nome: numero_br(v) for nome, v in zip(VALORES, celulas[1:])},
                "emitido_em": emitido_em,
                "url_origem": url,
                "dt_carga": datetime.now(),
            })
        # Uma ação sem valores indica mudança de layout: melhor parar do que perder dados.
        if not linhas:
            raise RelatorioInvalido(f"ação {acao_cod} sem tabela de valores reconhecida")
        registros.extend(linhas)
    return registros


def _coletar_programa(programa: int, ano: int, mes: int, usar_cache: bool):
    url = f"{URL_EXECUCAO}?" + urlencode({
        "hPRGAno": ano, "hPRGCod": f"{programa:04d}", "hTipo": "",
        "hACACodPPA": "", "MesBimestre": mes,
    })
    arquivo = DATA_DIR / "execucao" / f"ano={ano}" / f"mes={mes}" / f"programa_{programa:04d}.html"

    situacao, erro, tentativa = FALHA, None, 0
    for tentativa in range(1, TENTATIVAS + 1):
        try:
            if usar_cache and arquivo.exists():
                conteudo = arquivo.read_text(encoding="utf-8")
            else:
                resposta = sessao().get(url, timeout=(10, 60))
                if resposta.status_code == 500:
                    situacao, erro = SEM_RELATORIO, "HTTP 500"
                    if tentativa >= 2:
                        break
                    time.sleep(tentativa)
                    continue
                resposta.raise_for_status()
                conteudo = resposta.content.decode("cp1252", errors="replace")
                if "EXECUÇÃO REGIONALIZADA" not in conteudo.upper():
                    raise RelatorioInvalido("resposta sem o título do relatório")
                arquivo.parent.mkdir(parents=True, exist_ok=True)
                arquivo.write_text(conteudo, encoding="utf-8")

            linhas = extrair(conteudo, programa, ano, mes, url)
            if linhas:
                return linhas, None
            situacao, erro = SEM_DADOS, "nenhuma ação no relatório"
            break
        except (requests.RequestException, RelatorioInvalido) as exc:
            situacao, erro = FALHA, repr(exc)
            time.sleep(tentativa)

    return [], {"ano": ano, "programa_cod": programa, "url": url, "tipo": situacao,
                "tentativas_realizadas": tentativa, "erro": erro, "dt_carga": datetime.now()}


def coletar(programas: list[int], ano: int, mes: int, usar_cache: bool = False):
    """Retorna (dados, erros) da execução de um ano."""
    with ThreadPoolExecutor(max_workers=SIMULTANEOS) as executor:
        resultados = list(tqdm(
            executor.map(lambda p: _coletar_programa(p, ano, mes, usar_cache), programas),
            total=len(programas), desc=f"Execução {ano}",
        ))

    dados = pd.DataFrame([linha for linhas, _ in resultados for linha in linhas])
    erros = pd.DataFrame([erro for _, erro in resultados if erro], columns=COLUNAS_ERRO)
    for coluna in ["ano", "programa_cod", "tentativas_realizadas"]:
        erros[coluna] = erros[coluna].astype("Int64")
    erros["dt_carga"] = pd.to_datetime(erros["dt_carga"])
    if dados.empty:
        return dados, erros

    for coluna in INTEIROS:
        dados[coluna] = dados[coluna].astype("Int64")
    for coluna in VALORES:
        dados[coluna] = dados[coluna].astype("Float64")
    dados["is_total"] = dados["is_total"].astype("boolean")
    for coluna in ["emitido_em", "dt_carga"]:
        dados[coluna] = pd.to_datetime(dados[coluna])
    return dados.drop_duplicates("chave_relatorio", keep="last"), erros


def divergencias(dados: pd.DataFrame, tolerancia: float = 5.0) -> int:
    """Quantidade de ações em que a soma das regiões não fecha com o total."""
    chave = ["programa_cod", "acao_cod", "uo_cod"]
    soma = dados[~dados.is_total].groupby(chave, dropna=False).orcamentario_executado.sum()
    total = dados[dados.is_total].groupby(chave, dropna=False).orcamentario_executado.sum()
    return int((total.sub(soma, fill_value=0).abs() > tolerancia).sum())
