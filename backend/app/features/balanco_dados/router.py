from typing import Annotated
import httpx
from fastapi import APIRouter, Depends, HTTPException
from app.core.database import Database
from app.core.dependencies import get_db, get_http_client
from . import areas as areas_service, service

router = APIRouter(prefix='/dados', tags=['dados'])

@router.get('/resumo')
async def resumo(db: Annotated[Database, Depends(get_db)]):
    return await service.resumo(db)

@router.get('/regioes')
async def regioes(db: Annotated[Database, Depends(get_db)]):
    return await service.regioes(db)

@router.get('/municipios')
async def municipios(db: Annotated[Database, Depends(get_db)]):
    return await service.municipios(db)

@router.get('/ods')
async def ods(db: Annotated[Database, Depends(get_db)]):
    return await service.ods(db)

@router.get('/funcoes')
async def funcoes(db: Annotated[Database, Depends(get_db)]):
    return await service.funcoes(db)

@router.get('/uos')
async def uos(db: Annotated[Database, Depends(get_db)]):
    return await service.uos(db)

@router.get('/populacao')
async def populacao(client: Annotated[httpx.AsyncClient, Depends(get_http_client)]):
    return await service.populacao(client)

@router.get('/areas')
async def areas(db: Annotated[Database, Depends(get_db)]):
    try:
        return await areas_service.areas(db)
    except Exception as err:
        print(f"[balanco_dados] Erro ao montar as áreas: {err}")
        raise HTTPException(status_code=503, detail="Não foi possível consultar as áreas.") from err

@router.get('/areas/{area_id}')
async def area(area_id: str, db: Annotated[Database, Depends(get_db)]):
    if area_id not in {a["id"] for a in areas_service.AREAS}:
        raise HTTPException(status_code=404, detail="Área não encontrada.")
    try:
        dados = await areas_service.areas(db, area_id=area_id, limite_entregas=12)
    except Exception as err:
        print(f"[balanco_dados] Erro ao montar a área {area_id}: {err}")
        raise HTTPException(status_code=503, detail="Não foi possível consultar a área.") from err
    return {"ano": dados["ano"], **dados["areas"][0]}
