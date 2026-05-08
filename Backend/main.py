from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from activities_db import SessionLocal,engine
from models import ActivityTable
from activities_db import Base

Base.metadata.create_all(bind=engine)

app=FastAPI()
# @app.get("/")
# def home():
#     return{"message":"backend is working"}
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Activity(BaseModel):
    name:str
    activity:str
    hours:float

@app.post("/activities")

# creating a new activity

def add_activity(data:Activity):
    db: Session=SessionLocal()
    create_activity=ActivityTable(
        name=data.name,
        activity=data.activity,
        hours=data.hours
    )

    db.add(create_activity)
    db.commit()
    db.refresh(create_activity)

    return{
        "message":"Activity created"
    }



# get activities

@app.get("/activities")
def get_activities():
    db=SessionLocal()
    activities=db.query(ActivityTable).all()
    return activities

# get summary
@app.get("/summary")
def get_summary():
    db=SessionLocal()
    activities=db.query(ActivityTable).all()
    total_entries=len(activities)
    total_hours=0
    user_hours={}
    
    for item in activities:
        total_hours+=item.hours

        if item.name in user_hours:
            user_hours[item.name]+=item.hours
        else:
            user_hours[item.name]=item.hours

    most_active_user=""
    highest_hours=0

    for user, hours in user_hours.items():
        if hours>highest_hours:
            highest_hours=hours
            most_active_user=user

    return{
        "total_entries": total_entries,
        "total_hours":total_hours,
        "most_active_user":most_active_user
    } 

# delete activity

@app.delete("/activities/{activity_id}")
def delete_activity(activity_id:int):
    db:Session=SessionLocal()
    activity=db.query(ActivityTable).filter(
        ActivityTable.id==activity_id
    ).first()

    if not activity:
        return{"error":"activity not found"}
    
    db.delete(activity)
    db.commit()
    return{"message":"activity deleted"}




