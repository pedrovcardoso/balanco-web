"""Gravação no MySQL configurado em backend/.env."""

from __future__ import annotations

import pandas as pd
import pymysql

from app.core.config import settings


def conectar():
    return pymysql.connect(
        host=settings.db_host, port=settings.db_port, user=settings.db_user,
        password=settings.db_password, database=settings.db_name,
        charset="utf8mb4", autocommit=False,
    )


def destino() -> str:
    return f"{settings.db_name} em {settings.db_host}:{settings.db_port}"


def _nome(valor: str) -> str:
    if not valor.replace("_", "").isalnum():
        raise ValueError(f"Identificador SQL inválido: {valor!r}")
    return f"`{valor}`"


def _tipo(serie: pd.Series) -> str:
    if pd.api.types.is_bool_dtype(serie.dtype):
        return "TINYINT(1)"
    if pd.api.types.is_integer_dtype(serie.dtype):
        return "BIGINT"
    if pd.api.types.is_float_dtype(serie.dtype):
        return "DOUBLE"
    if pd.api.types.is_datetime64_any_dtype(serie.dtype):
        return "DATETIME"
    return "LONGTEXT"


def _existe(cursor, tabela: str) -> bool:
    cursor.execute(
        "SELECT 1 FROM information_schema.tables "
        "WHERE table_schema = DATABASE() AND table_name = %s",
        (tabela,),
    )
    return cursor.fetchone() is not None


def _criar(cursor, tabela: str, df: pd.DataFrame) -> None:
    colunas = ", ".join(f"{_nome(c)} {_tipo(df[c])} NULL" for c in df.columns)
    cursor.execute(
        f"CREATE TABLE IF NOT EXISTS {_nome(tabela)} ({colunas}) "
        "ENGINE=InnoDB DEFAULT CHARSET=utf8mb4"
    )


def _inserir(cursor, tabela: str, df: pd.DataFrame, lote: int = 1000) -> None:
    if df.empty:
        return
    colunas = ", ".join(_nome(c) for c in df.columns)
    marcadores = ", ".join(["%s"] * len(df.columns))
    sql = f"INSERT INTO {_nome(tabela)} ({colunas}) VALUES ({marcadores})"
    valores = df.astype(object).where(df.notna(), None)
    for inicio in range(0, len(valores), lote):
        linhas = valores.iloc[inicio:inicio + lote].itertuples(index=False, name=None)
        cursor.executemany(sql, list(linhas))


def substituir_tabelas(tabelas: dict[str, pd.DataFrame]) -> None:
    """Recria as tabelas e troca todas de uma vez (RENAME atômico).

    O esquema acompanha a origem e o site nunca vê uma carga pela metade.
    """
    conexao = conectar()
    try:
        with conexao.cursor() as cursor:
            for tabela, df in tabelas.items():
                cursor.execute(f"DROP TABLE IF EXISTS {_nome(tabela + '__nova')}")
                _criar(cursor, tabela + "__nova", df)
                _inserir(cursor, tabela + "__nova", df)
            conexao.commit()

            trocas = []
            for tabela in tabelas:
                cursor.execute(f"DROP TABLE IF EXISTS {_nome(tabela + '__antiga')}")
                if _existe(cursor, tabela):
                    trocas.append(f"{_nome(tabela)} TO {_nome(tabela + '__antiga')}")
                trocas.append(f"{_nome(tabela + '__nova')} TO {_nome(tabela)}")
            cursor.execute("RENAME TABLE " + ", ".join(trocas))
            for tabela in tabelas:
                cursor.execute(f"DROP TABLE IF EXISTS {_nome(tabela + '__antiga')}")
    finally:
        conexao.close()


def _colunas(cursor, tabela: str) -> set[str]:
    cursor.execute(
        "SELECT column_name FROM information_schema.columns "
        "WHERE table_schema = DATABASE() AND table_name = %s",
        (tabela,),
    )
    return {linha[0] for linha in cursor.fetchall()}


def substituir_ano(tabela: str, df: pd.DataFrame, ano: int) -> None:
    """Troca somente as linhas de um ano, preservando os demais exercícios."""
    conexao = conectar()
    try:
        with conexao.cursor() as cursor:
            existentes = _colunas(cursor, tabela)
            # Formato antigo, sem ano: não há exercícios a preservar separadamente.
            if existentes and "ano" not in existentes:
                substituir_tabelas({tabela: df})
                return
            _criar(cursor, tabela, df)
            existentes = _colunas(cursor, tabela)
            for coluna in df.columns:
                if coluna not in existentes:
                    cursor.execute(
                        f"ALTER TABLE {_nome(tabela)} "
                        f"ADD COLUMN {_nome(coluna)} {_tipo(df[coluna])} NULL"
                    )
            # Linhas sem ano vêm do formato antigo da tabela de erros.
            cursor.execute(f"DELETE FROM {_nome(tabela)} WHERE ano = %s OR ano IS NULL", (ano,))
            _inserir(cursor, tabela, df)
        conexao.commit()
    except Exception:
        conexao.rollback()
        raise
    finally:
        conexao.close()


def programas_carregados(tabela: str, ano: int) -> set[int]:
    conexao = conectar()
    try:
        with conexao.cursor() as cursor:
            if "ano" not in _colunas(cursor, tabela):
                return set()
            cursor.execute(
                f"SELECT DISTINCT programa_cod FROM {_nome(tabela)} WHERE ano = %s", (ano,)
            )
            return {int(linha[0]) for linha in cursor.fetchall()}
    finally:
        conexao.close()
