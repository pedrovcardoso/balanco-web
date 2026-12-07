"""Download e transformação das quatro bases texto do planejamento (PPAG)."""

from __future__ import annotations

import re
import time
import unicodedata
from pathlib import Path

import pandas as pd

from .config import BASES, BOOL, DATA_DIR, INT, NUM, SITE
from .http import sessao

RAW_DIR = DATA_DIR / "raw"
_ANO = re.compile(r"^(.*?)\s*\(?(20\d{2})\)?$")


class BaseInvalida(RuntimeError):
    """A origem não tem o formato esperado; nada deve ser publicado."""


def baixar(nome: str, usar_cache: bool = False) -> Path:
    fonte = BASES[nome]
    destino = RAW_DIR / fonte["arquivo"]
    if usar_cache and destino.exists():
        return destino

    # O SIGPLAN só atualiza o .txt depois que o relatório de geração é chamado.
    geracao = sessao().get(f"{SITE}/v4/Relatorios/{fonte['relatorio']}", timeout=(30, 600))
    geracao.raise_for_status()
    if "gerado com sucesso" not in geracao.text.lower():
        raise BaseInvalida(f"{nome}: o SIGPLAN não confirmou a geração do arquivo.")
    time.sleep(2)

    resposta = sessao().get(f"{SITE}/BasesTxt/{fonte['arquivo']}", timeout=(30, 600))
    resposta.raise_for_status()
    if b"|" not in resposta.content[:4096]:
        raise BaseInvalida(f"{nome}: o conteúdo baixado não é delimitado por '|'.")

    RAW_DIR.mkdir(parents=True, exist_ok=True)
    temporario = destino.with_suffix(".part")
    temporario.write_bytes(resposta.content)
    temporario.replace(destino)
    return destino


def _normalizar(texto: str) -> str:
    return unicodedata.normalize("NFC", str(texto).replace("﻿", "").strip())


def ler(caminho: Path) -> pd.DataFrame:
    df = pd.read_csv(
        caminho, sep="|", encoding="cp1252", dtype="string",
        keep_default_na=False, on_bad_lines="error",
    )
    df.columns = [_normalizar(c) for c in df.columns]
    if df.columns.duplicated().any():
        raise BaseInvalida(f"{caminho.name}: cabeçalhos duplicados.")
    return df


def converter(coluna: pd.Series, tipo: str) -> pd.Series:
    limpa = coluna.astype("string").str.strip()
    limpa = limpa.mask(limpa == "", pd.NA)
    if tipo == BOOL:
        valores = {"SIM": True, "S": True, "1": True, "TRUE": True, "EM APURAÇÃO": True,
                   "NÃO": False, "NAO": False, "N": False, "0": False, "FALSE": False}
        return limpa.str.upper().map(valores, na_action="ignore").astype("boolean")
    if tipo in (INT, NUM):
        texto = limpa.str.replace(r"\s", "", regex=True)
        decimal_br = texto.str.contains(",", na=False)
        texto = texto.mask(
            decimal_br,
            texto.str.replace(".", "", regex=False).str.replace(",", ".", regex=False),
        )
        numero = pd.to_numeric(texto, errors="coerce").astype("Float64")
        return numero.round().astype("Int64") if tipo == INT else numero
    return limpa


def transformar(nome: str, bruto: pd.DataFrame) -> tuple[pd.DataFrame, pd.DataFrame, list[str]]:
    """Separa a base em cadastro e metas (uma linha por ano).

    Retorna (cadastro, metas, colunas_ignoradas).
    """
    fonte = BASES[nome]
    mapeadas = {_normalizar(origem): destino for origem, destino in fonte["colunas"].items()}
    ausentes = [c for c in mapeadas if c not in bruto.columns]
    if ausentes:
        raise BaseInvalida(f"{nome}: colunas ausentes na origem: {ausentes}")

    cadastro = pd.DataFrame(
        {destino: converter(bruto[origem], tipo) for origem, (destino, tipo) in mapeadas.items()}
    )

    anuais: dict[int, dict[str, str]] = {}
    ignoradas = []
    for coluna in bruto.columns:
        if coluna in mapeadas:
            continue
        achado = _ANO.match(coluna)
        if achado and achado.group(1) in fonte["anuais"]:
            anuais.setdefault(int(achado.group(2)), {})[achado.group(1)] = coluna
        else:
            ignoradas.append(coluna)

    if not anuais:
        raise BaseInvalida(f"{nome}: nenhuma coluna de previsão anual encontrada.")

    chave = fonte["chave_metas"]
    partes = []
    for ano, colunas in sorted(anuais.items()):
        faltando = set(fonte["anuais"]) - set(colunas)
        if faltando:
            raise BaseInvalida(f"{nome}: {ano} sem as colunas {sorted(faltando)}")
        parte = cadastro[chave].copy()
        parte["ano"] = pd.Series(ano, index=parte.index, dtype="Int64")
        for prefixo, (destino, tipo) in fonte["anuais"].items():
            parte[destino] = converter(bruto[colunas[prefixo]], tipo)
        partes.append(parte)
    metas = pd.concat(partes, ignore_index=True)

    if fonte.get("metas_unicas_por_chave"):
        metas = metas.drop_duplicates()
        if metas.duplicated(chave + ["ano"]).any():
            raise BaseInvalida(f"{nome}: o mesmo {chave} tem metas diferentes na origem.")

    return cadastro, metas.reset_index(drop=True), ignoradas
