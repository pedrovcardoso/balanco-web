from __future__ import annotations

import threading

import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

_local = threading.local()


def sessao() -> requests.Session:
    """Uma sessão por thread, com novas tentativas para instabilidade do servidor."""
    if not hasattr(_local, "sessao"):
        # read=0: a coleta já repete por conta própria; repetir nas duas camadas faz um
        # único relatório travado segurar a carga por mais de 15 minutos.
        retry = Retry(total=3, read=0, backoff_factor=2, status_forcelist=(429, 502, 503, 504))
        s = requests.Session()
        s.headers["User-Agent"] = "Mozilla/5.0 (compatible; SIGPLAN-Pipeline/2.0)"
        s.mount("https://", HTTPAdapter(max_retries=retry))
        _local.sessao = s
    return _local.sessao
