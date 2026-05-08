from sqlalchemy import Column, Integer, String, Float

from activities_db import Base


class ActivityTable(Base):

    __tablename__ = "activities"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String)

    activity = Column(String)

    hours = Column(Float)