from typing import Literal
from pydantic import BaseModel, ConfigDict, Field, field_validator

WaterStatus = Literal['available', 'soon', 'empty', 'nothing']

class WaterPointBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    area: str = Field(..., min_length=2, max_length=80)
    time: str = Field(..., pattern=r'^([01]\d|2[0-3]):[0-5]\d$')
    type: str = Field(..., min_length=2, max_length=80)
    status: WaterStatus

    @field_validator('name', 'area', 'type')
    @classmethod
    def trim_text(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError('القيمة لا يمكن أن تكون فارغة')
        return value

class WaterPointCreate(WaterPointBase):
    pass

class WaterPointUpdate(WaterPointBase):
    pass

class WaterPoint(WaterPointBase):
    model_config = ConfigDict(from_attributes=True)
    id: int

class WaterPointList(BaseModel):
    items: list[WaterPoint]
    total: int
    limit: int
    offset: int

class WaterPointStats(BaseModel):
    total: int
    available: int
    soon: int
    empty: int
    nothing: int
