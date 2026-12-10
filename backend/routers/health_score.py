from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List
from services.claude_service import calculate_money_health_score

router = APIRouter()

class HealthScoreRequest(BaseModel):
    age: int
    monthly_income: float
    monthly_expenses: float
    emergency_fund_months: float
    has_health_insurance: bool
    has_life_insurance: bool
    monthly_investment: float
    investment_types: List[str]
    monthly_emi: float
    uses_80c: bool
    has_nps_ppf: bool

@router.post("/health-score")
async def get_health_score(data: HealthScoreRequest):
    try:
        result = calculate_money_health_score(data.model_dump())
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
