from pydantic import BaseModel
from typing import List, Optional

class Crop(BaseModel):
    id: str
    name: str
    season: str  # e.g., "Rabi", "Kharif-1", "Kharif-2"
    cost_per_bigha: float
    yield_per_bigha: float  # in kg or maund
    price_per_unit: float
    duration_days: int
    suitable_for_panchagarh: bool = True

class ScheduleRequest(BaseModel):
    investment_amount: float
    land_size_bigha: float
    start_date: str # ISO format YYYY-MM-DD

class SeasonalPlan(BaseModel):
    season: str
    year: int
    crop: Optional[Crop] = None
    cost: float
    revenue: float
    profit: float

class YearlyPlan(BaseModel):
    year: int
    seasons: List[SeasonalPlan]
    total_profit: float

class ScheduleResponse(BaseModel):
    schedule: List[YearlyPlan]
    total_investment: float
    total_revenue: float
    total_profit: float
    roi: float
