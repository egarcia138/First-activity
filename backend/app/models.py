from sqlalchemy import Column, Date, Float, Integer, String

from .database import Base


class ShiftPerformance(Base):
    __tablename__ = "shift_performance"

    id = Column(Integer, primary_key=True, index=True)
    shift_name = Column(String, index=True)
    date = Column(Date, index=True)
    sort_rate = Column(Float)
    sort_rate_target = Column(Float)
    density = Column(Float)
    density_target = Column(Float)
    tote_utilization = Column(Float)
    tote_target = Column(Float)
    mp_rate = Column(Float)
    mp_target = Column(Float)
    labor_hours_planned = Column(Float)
    labor_hours_actual = Column(Float)
    freight_mix_pct = Column(Float)
    lc1_hours = Column(Float)
