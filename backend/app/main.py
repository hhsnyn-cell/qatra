from contextlib import asynccontextmanager
from typing import Annotated, Literal
from fastapi import FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from . import crud
from .database import init_db
from .schemas import WaterPoint, WaterPointCreate, WaterPointList, WaterPointStats, WaterPointUpdate

@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_db()
    yield

app = FastAPI(title='شبكة الأمل - قطرة API', description='REST API لإدارة نقاط توزيع المياه ومواردها.', version='1.0.0', lifespan=lifespan)
app.add_middleware(CORSMiddleware, allow_origins=['*'], allow_credentials=False, allow_methods=['*'], allow_headers=['*'])

@app.get('/api/health', tags=['النظام'])
def health():
    return {'status': 'ok', 'service': 'qatra-api'}

@app.get('/api/water-points', response_model=WaterPointList, tags=['نقاط المياه'])
def list_water_points(area: str | None = None, water_type: str | None = None,
                      point_status: Annotated[Literal['available', 'soon', 'empty', 'nothing'] | None, Query(alias='status')] = None,
                      limit: int = Query(100, ge=1, le=500), offset: int = Query(0, ge=0)):
    items, total = crud.list_points(area, water_type, point_status, limit, offset)
    return {'items': items, 'total': total, 'limit': limit, 'offset': offset}

@app.get('/api/water-points/stats', response_model=WaterPointStats, tags=['نقاط المياه'])
def water_point_stats():
    return crud.stats()

@app.get('/api/water-points/{point_id}', response_model=WaterPoint, tags=['نقاط المياه'])
def get_water_point(point_id: int):
    point = crud.get_point(point_id)
    if not point:
        raise HTTPException(status_code=404, detail='نقطة المياه غير موجودة')
    return point

@app.post('/api/water-points', response_model=WaterPoint, status_code=status.HTTP_201_CREATED, tags=['نقاط المياه'])
def create_water_point(point: WaterPointCreate):
    return crud.create_point(point)

@app.put('/api/water-points/{point_id}', response_model=WaterPoint, tags=['نقاط المياه'])
def update_water_point(point_id: int, point: WaterPointUpdate):
    updated = crud.update_point(point_id, point)
    if not updated:
        raise HTTPException(status_code=404, detail='نقطة المياه غير موجودة')
    return updated

@app.delete('/api/water-points/{point_id}', status_code=status.HTTP_204_NO_CONTENT, tags=['نقاط المياه'])
def delete_water_point(point_id: int):
    if not crud.delete_point(point_id):
        raise HTTPException(status_code=404, detail='نقطة المياه غير موجودة')
