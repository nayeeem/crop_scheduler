from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.models import Crop, ScheduleRequest, ScheduleResponse
from app.logic import get_crops, generate_schedule

app = FastAPI(title="Panchagarh Crop Scheduler")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/crops", response_model=list[Crop])
def list_crops():
    return get_crops()

@app.post("/schedule", response_model=ScheduleResponse)
def create_schedule(request: ScheduleRequest):
    return generate_schedule(request)
