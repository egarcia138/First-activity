from fastapi import Depends, FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from . import models, schemas, services
from .database import Base, engine, get_db

Base.metadata.create_all(bind=engine)

app = FastAPI(title="ShiftBridgePro API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/upload", response_model=list[schemas.ShiftPerformanceRead])
async def upload_csv(file: UploadFile = File(...), db: Session = Depends(get_db)):
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files are supported")

    content = await file.read()
    rows = services.parse_csv(content)
    inserted = []
    for row in rows:
        record = models.ShiftPerformance(**row)
        db.add(record)
        inserted.append(record)
    db.commit()
    for row in inserted:
        db.refresh(row)
    return inserted


@app.get("/shifts", response_model=list[schemas.ShiftPerformanceRead])
def list_shifts(db: Session = Depends(get_db)):
    return db.query(models.ShiftPerformance).order_by(models.ShiftPerformance.date.desc()).all()


@app.get("/bridge/{shift_id}", response_model=schemas.BridgeResponse)
def get_bridge(shift_id: int, db: Session = Depends(get_db)):
    record = db.query(models.ShiftPerformance).filter(models.ShiftPerformance.id == shift_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Shift not found")

    variance = services.calculate_variance(record)
    narrative = services.generate_bridge_narrative(record, variance)
    plan = services.generate_action_plan(variance)
    return {
        "shift_name": record.shift_name,
        "date": record.date,
        **narrative,
        "action_plan": plan,
    }


@app.get("/variance/{shift_id}", response_model=list[schemas.VarianceMetric])
def get_variance(shift_id: int, db: Session = Depends(get_db)):
    record = db.query(models.ShiftPerformance).filter(models.ShiftPerformance.id == shift_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Shift not found")
    return services.calculate_variance(record)


@app.get("/compare", response_model=schemas.ComparisonResponse)
def compare(base_shift_id: int, compare_shift_id: int, db: Session = Depends(get_db)):
    base = db.query(models.ShiftPerformance).filter(models.ShiftPerformance.id == base_shift_id).first()
    other = db.query(models.ShiftPerformance).filter(models.ShiftPerformance.id == compare_shift_id).first()
    if not base or not other:
        raise HTTPException(status_code=404, detail="One or both shifts not found")
    result = services.compare_shifts(base, other)
    return {
        "base_shift": f"{base.shift_name} ({base.date})",
        "compare_shift": f"{other.shift_name} ({other.date})",
        **result,
    }
