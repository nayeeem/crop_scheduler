from typing import List, Dict
from app.models import Crop, ScheduleRequest, ScheduleResponse, YearlyPlan, SeasonalPlan
import datetime

# Static Data for Panchagarh Crops
# Seasons: Rabi (Winter), Kharif-1 (Summer), Kharif-2 (Monsoon/Late Summer)
AVAILABLE_CROPS = [
    Crop(id="wheat", name="Wheat", season="Rabi", cost_per_bigha=8000, yield_per_bigha=450, price_per_unit=30, duration_days=110),
    Crop(id="maize", name="Maize", season="Rabi", cost_per_bigha=12000, yield_per_bigha=900, price_per_unit=22, duration_days=130),
    Crop(id="potato", name="Potato", season="Rabi", cost_per_bigha=20000, yield_per_bigha=2500, price_per_unit=15, duration_days=90),
    Crop(id="mustard", name="Mustard", season="Rabi", cost_per_bigha=4000, yield_per_bigha=150, price_per_unit=60, duration_days=80),
    
    Crop(id="jute", name="Jute", season="Kharif-1", cost_per_bigha=10000, yield_per_bigha=300, price_per_unit=65, duration_days=120),
    Crop(id="aus_rice", name="Aus Rice", season="Kharif-1", cost_per_bigha=9000, yield_per_bigha=500, price_per_unit=25, duration_days=100),
    
    Crop(id="aman_rice", name="Aman Rice", season="Kharif-2", cost_per_bigha=11000, yield_per_bigha=600, price_per_unit=28, duration_days=140),
    # Tea is a permanent crop common in Panchagarh, but we'll stick to seasonal for rotation logic for now.
]

SEASON_ORDER = ["Rabi", "Kharif-1", "Kharif-2"]

def get_crops() -> List[Crop]:
    return AVAILABLE_CROPS

def suggest_crop_for_season(season: str, budget: float, land_size: float) -> Crop:
    # Find crops for this season
    possible = [c for c in AVAILABLE_CROPS if c.season == season]
    if not possible:
        return None
    
    # Simple Heuristic: Maximize ROI (Revenue - Cost) / Cost
    # Filter by budget
    affordable = [c for c in possible if c.cost_per_bigha * land_size <= budget]
    
    if not affordable:
        return None # Can't afford anything this season
        
    # Sort by profit per bigha
    affordable.sort(key=lambda c: (c.yield_per_bigha * c.price_per_unit) - c.cost_per_bigha, reverse=True)
    
    return affordable[0]

def generate_schedule(request: ScheduleRequest) -> ScheduleResponse:
    current_capital = request.investment_amount
    land_size = request.land_size_bigha
    
    yearly_plans = []
    
    # Start loop for 5 years
    current_year = int(request.start_date.split("-")[0])
    
    total_investment = 0 # Initial + Re-invested
    total_revenue = 0
    total_profit = 0
    
    # Simplified Logic: We iterate through 5 years * 3 seasons
    for y in range(5):
        year_num = current_year + y
        seasonal_plans = []
        year_profit = 0
        
        for season in SEASON_ORDER:
            # Determine crop
            recommended_crop = suggest_crop_for_season(season, current_capital, land_size)
            
            plan = SeasonalPlan(season=season, year=year_num, cost=0, revenue=0, profit=0)
            
            if recommended_crop:
                cost = recommended_crop.cost_per_bigha * land_size
                revenue = recommended_crop.yield_per_bigha * recommended_crop.price_per_unit * land_size
                profit = revenue - cost
                
                # Update Capital (Assuming we re-invest profit immediately for next season)
                # But farmers also need to live. Let's assume 50% profit is taken out, 50% re-invested?
                # For this simplified model, let's assume ALL capital + profit is available for next season
                # OR we just track "Available Liquidity".
                
                current_capital = current_capital - cost + revenue
                
                plan.crop = recommended_crop
                plan.cost = cost
                plan.revenue = revenue
                plan.profit = profit
                
                year_profit += profit
                total_revenue += revenue
                # We count initial investment once. Operational costs are deducted from revenue.
            
            seasonal_plans.append(plan)
            
        yearly_plans.append(YearlyPlan(year=year_num, seasons=seasonal_plans, total_profit=year_profit))
        total_profit += year_profit

    # Total Investment is just the starting amount for ROI calc usually, 
    # but here let's stick to the initial amount user put in.
    initial_investment = request.investment_amount
    roi = (total_profit / initial_investment) * 100 if initial_investment > 0 else 0

    return ScheduleResponse(
        schedule=yearly_plans,
        total_investment=initial_investment,
        total_revenue=total_revenue,
        total_profit=total_profit,
        roi=roi
    )
