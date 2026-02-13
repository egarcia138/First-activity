from datetime import date
from typing import Dict, List

from pydantic import BaseModel


class ShiftPerformanceBase(BaseModel):
    shift_name: str
    date: date
    sort_rate: float
    sort_rate_target: float
    density: float
    density_target: float
    tote_utilization: float
    tote_target: float
    mp_rate: float
    mp_target: float
    labor_hours_planned: float
    labor_hours_actual: float
    freight_mix_pct: float
    lc1_hours: float


class ShiftPerformanceRead(ShiftPerformanceBase):
    id: int

    class Config:
        from_attributes = True


class VarianceMetric(BaseModel):
    metric: str
    actual: float
    target: float
    variance: float
    impact_score: float
    contribution_pct: float
    miss_type: str


class BridgeResponse(BaseModel):
    shift_name: str
    date: date
    primary_driver: str
    secondary_impacts: List[str]
    quantified_gap: str
    narrative: str
    action_plan: Dict[str, List[str]]


class ComparisonResponse(BaseModel):
    base_shift: str
    compare_shift: str
    summary: str
    coaching_focus: List[str]
    recognition: List[str]
