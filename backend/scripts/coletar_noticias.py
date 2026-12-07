"""Mantém em tb_noticias o estoque das publicações da Agência Minas.

Uso, a partir da pasta backend:

    python -m scripts.coletar_noticias                # ano atual
    python -m scripts.coletar_noticias --ano 2025
    python -m scripts.coletar_noticias --simular      # só consulta a origem

Pode ser repetido à vontade: só baixa o texto de notícias novas ou alteradas.
"""

from __future__ import annotations

import argparse
import json
import sys
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime

from bs4 import BeautifulSoup
from tqdm.auto import tqdm

from scripts.sigplan.http import sessao

SITE = "https://www.agenciaminas.mg.gov.br"
API = f"{SITE}/api/news"
SIMULTANEOS = 5

CRIAR_TABELA = """
CREATE TABLE IF NOT EXISTS tb_noticias (
    id                  BIGINT PRIMARY KEY,
    publicado_em        DATETIME NOT NULL COMMENT 'UTC, como na origem',
    titulo              VARCHAR(1000) NOT NULL,
    subtitulo           TEXT,
    slug                VARCHAR(600) NOT NULL,
    url                 VARCHAR(700) NOT NULL,
    corpo_html          MEDIUMTEXT,
    corpo_texto         MEDIUMTEXT,
    categorias          JSON,
    territorios         JSON,
    is_governador       TINYINT(1),
    imagem_arquivo      VARCHAR(700),
    imagem_credito      VARCHAR(500),
    atualizado_na_origem DATETIME,
    coletado_em         DATETIME NOT NULL,
    KEY idx_noticias_publicado (publicado_em),
    FULLTEXT KEY ft_noticias (titulo, subtitulo, corpo_texto)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
"""


def _json(url: str, **parametros) -> dict:
    resposta = sessao().get(url, params=parametros, timeout=(15, 60))
    resposta.raise_for_status()
    return resposta.json()


def _data(valor: str | None) -> datetime | None:
    return datetime.fromisoformat(valor.replace("Z", "+00:00")).replace(tzinfo=None) if valor else None


def listar(ano: int) -> list[dict]:
    """Todas as notícias publicadas no ano (sem o corpo do texto)."""
    itens, pagina, total_paginas = {}, 1, 1
    while pagina <= total_paginas:
        dados = _json(
            API, publish=1, page=pagina, limit=50, orderBy="asc", orderByColumn="published_at",
            initialDate=f"{ano}-01-01", finalDate=f"{ano}-12-31",
        )
        total_paginas, total = dados["totalPages"], dados["total"]
        itens.update({n["id"]: n for n in dados["results"]})
        pagina += 1
    if len(itens) < total:
        print(f"AVISO: a origem informa {total} notícias, mas a paginação trouxe {len(itens)}.")
    return list(itens.values())


def detalhar(resumo: dict) -> dict | None:
    try:
        noticia = _json(f"{API}/slug/{resumo['slug']}")
    except Exception as exc:
        print(f"FALHA: {resumo['slug']}: {exc}")
        return None
    corpo = noticia.get("body") or ""
    nomes = lambda itens: json.dumps([i["name"] for i in itens or []], ensure_ascii=False)
    return {
        "id": resumo["id"],
        "publicado_em": _data(resumo["published_at"]),
        "titulo": resumo["title"].strip(),
        "subtitulo": (resumo.get("subtitle") or "").strip() or None,
        "slug": resumo["slug"],
        "url": f"{SITE}/noticia/{resumo['slug']}",
        "corpo_html": corpo,
        "corpo_texto": " ".join(BeautifulSoup(corpo, "html.parser").get_text(" ").split()),
        "categorias": nomes(noticia.get("categories")),
        "territorios": nomes(noticia.get("territories")),
        "is_governador": noticia.get("is_government"),
        "imagem_arquivo": noticia.get("image_file_name"),
        "imagem_credito": noticia.get("photo_credit"),
        "atualizado_na_origem": _data(resumo.get("updated_at")),
        "coletado_em": datetime.now(),
    }


def gravar(conexao, noticias: list[dict]) -> None:
    colunas = list(noticias[0])
    atualizacoes = ", ".join(f"{c} = VALUES({c})" for c in colunas if c != "id")
    sql = (f"INSERT INTO tb_noticias ({', '.join(colunas)}) "
           f"VALUES ({', '.join(['%s'] * len(colunas))}) "
           f"ON DUPLICATE KEY UPDATE {atualizacoes}")
    with conexao.cursor() as cursor:
        cursor.executemany(sql, [tuple(n[c] for c in colunas) for n in noticias])
    conexao.commit()


def main() -> int:
    parser = argparse.ArgumentParser(prog="python -m scripts.coletar_noticias")
    parser.add_argument("--ano", type=int, default=date.today().year)
    parser.add_argument("--simular", action="store_true", help="não conecta nem grava no banco")
    args = parser.parse_args()

    conexao, atuais = None, {}
    if not args.simular:
        from scripts.sigplan import banco

        print(f"Banco de destino: {banco.destino()}")
        conexao = banco.conectar()
        with conexao.cursor() as cursor:
            cursor.execute(CRIAR_TABELA)
            cursor.execute("SELECT id, atualizado_na_origem FROM tb_noticias")
            atuais = dict(cursor.fetchall())

    resumos = listar(args.ano)
    pendentes = [
        r for r in resumos
        if r["id"] not in atuais or atuais[r["id"]] != _data(r.get("updated_at"))
    ]
    print(f"{args.ano}: {len(resumos)} notícias na origem, {len(pendentes)} novas ou alteradas.")
    if args.simular:
        return 0

    falhas = 0
    try:
        with ThreadPoolExecutor(max_workers=SIMULTANEOS) as executor:
            lote = []
            for noticia in tqdm(executor.map(detalhar, pendentes), total=len(pendentes)):
                if noticia is None:
                    falhas += 1
                    continue
                lote.append(noticia)
                # Grava aos poucos: uma queda do túnel não perde o que já foi baixado.
                if len(lote) == 100:
                    gravar(conexao, lote)
                    lote = []
            if lote:
                gravar(conexao, lote)
    finally:
        conexao.close()

    print(f"Concluído com {falhas} falhas." + (" Rode de novo para completar." if falhas else ""))
    return 1 if falhas else 0


if __name__ == "__main__":
    sys.exit(main())
