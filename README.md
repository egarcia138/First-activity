# ShiftBridgePro

ShiftBridgePro is a local web application for Amazon Area Managers to upload shift performance CSV files and generate bridge-ready insights:
- Performance bridge narrative
- Root cause and weighted driver analysis
- Action plans with ownership suggestions
- Shift-to-shift comparison summaries

## Tech Stack
- Backend: FastAPI + SQLAlchemy + SQLite
- Frontend: React (Vite) + Tailwind CSS
- Data ingest: CSV upload endpoint
- Tests: Pytest unit tests for variance engine and narrative formatting

## Project Structure

```text
ShiftBridgePro/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── services.py
│   │   ├── schemas.py
│   │   └── database.py
│   ├── tests/
│   │   └── test_services.py
│   ├── data/
│   │   └── example_shifts.csv
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js
└── README.md
```

## CSV Format
Required headers:
- Shift Name
- Date
- Sort Rate
- Sort Rate Target
- Density
- Density Target
- Tote Utilization
- Tote Target
- MP Rate
- MP Target
- Labor Hours Planned
- Labor Hours Actual
- Freight Mix %
- LC1 Hours

See `backend/data/example_shifts.csv` for a working sample.

## Setup Instructions

### 1) Backend setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Backend runs at `http://localhost:8000`.

### 2) Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## How to Run Locally
1. Start backend server.
2. Start frontend dev server.
3. Open frontend in browser.
4. Upload `backend/data/example_shifts.csv`.
5. Select a shift and generate bridge narrative.
6. Select two shifts and generate comparison summary.

## Running Tests

```bash
cd backend
PYTHONPATH=. pytest
```

## Notes on Variance Engine
- Variance is computed against each target.
- Weighted impact model identifies primary and secondary bridge drivers.
- Misses are labeled as structural or controllable.
- Contribution percentage quantifies each metric share of total weighted miss.
