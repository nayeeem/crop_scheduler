from app.logic import generate_schedule
from app.models import ScheduleRequest

def test_schedule_generation():
    req = ScheduleRequest(
        investment_amount=50000,
        land_size_bigha=5,
        start_date="2025-01-01"
    )
    res = generate_schedule(req)
    
    print("Total Investment:", res.total_investment)
    print("Total Profit:", res.total_profit)
    print("ROI:", res.roi)
    
    assert res.total_investment == 50000
    assert len(res.schedule) == 5
    print("Test Passed!")

if __name__ == "__main__":
    test_schedule_generation()
