from __future__ import annotations

from datetime import datetime
from io import StringIO
from typing import Dict, List

import csv


METRIC_CONFIG = {
    "sort_rate": {"target": "sort_rate_target", "weight": 0.33, "direction": "higher_better", "kind": "controllable"},
    "density": {"target": "density_target", "weight": 0.22, "direction": "higher_better", "kind": "structural"},
    "tote_utilization": {
        "target": "tote_target",
        "weight": 0.2,
        "direction": "higher_better",
        "kind": "controllable",
    },
    "mp_rate": {"target": "mp_target", "weight": 0.25, "direction": "higher_better", "kind": "controllable"},
}

DISPLAY = {
    "sort_rate": "Sort Rate",
    "density": "Density",
    "tote_utilization": "Tote Utilization",
    "mp_rate": "MP Rate",
}


def parse_csv(content: bytes) -> List[Dict]:
    reader = csv.DictReader(StringIO(content.decode("utf-8")))
    rows: List[Dict] = []
    for row in reader:
        rows.append(
            {
                "shift_name": row["Shift Name"],
                "date": datetime.strptime(row["Date"], "%Y-%m-%d").date(),
                "sort_rate": float(row["Sort Rate"]),
                "sort_rate_target": float(row["Sort Rate Target"]),
                "density": float(row["Density"]),
                "density_target": float(row["Density Target"]),
                "tote_utilization": float(row["Tote Utilization"]),
                "tote_target": float(row["Tote Target"]),
                "mp_rate": float(row["MP Rate"]),
                "mp_target": float(row["MP Target"]),
                "labor_hours_planned": float(row["Labor Hours Planned"]),
                "labor_hours_actual": float(row["Labor Hours Actual"]),
                "freight_mix_pct": float(row["Freight Mix %"]),
                "lc1_hours": float(row["LC1 Hours"]),
            }
        )
    return rows


def calculate_variance(record) -> List[Dict]:
    metrics = []
    total_impact = 0.0
    for metric, cfg in METRIC_CONFIG.items():
        actual = float(getattr(record, metric))
        target = float(getattr(record, cfg["target"]))
        variance = actual - target
        miss = max(0.0, target - actual) if cfg["direction"] == "higher_better" else max(0.0, actual - target)
        impact = miss * cfg["weight"]
        total_impact += impact
        metrics.append(
            {
                "metric": metric,
                "actual": round(actual, 2),
                "target": round(target, 2),
                "variance": round(variance, 2),
                "impact_score": round(impact, 4),
                "contribution_pct": 0.0,
                "miss_type": cfg["kind"],
            }
        )

    for item in metrics:
        item["contribution_pct"] = round((item["impact_score"] / total_impact * 100), 2) if total_impact else 0.0
    metrics.sort(key=lambda x: x["impact_score"], reverse=True)
    return metrics


def identify_primary_driver(variance_metrics: List[Dict]) -> Dict:
    return variance_metrics[0] if variance_metrics else {}


def generate_bridge_narrative(record, variance_metrics: List[Dict]) -> Dict:
    primary = identify_primary_driver(variance_metrics)
    secondary = variance_metrics[1:3]

    total_gap = sum(max(0.0, m["target"] - m["actual"]) for m in variance_metrics)
    primary_name = DISPLAY.get(primary.get("metric", ""), "No Driver")

    secondary_lines = [
        f"{DISPLAY.get(m['metric'], m['metric'])} contributed {m['contribution_pct']}% of weighted miss"
        for m in secondary
        if m["impact_score"] > 0
    ]
    quant = (
        f"Total gap to targets was {round(total_gap, 2)} units. {primary_name} represented {primary.get('contribution_pct', 0)}% of weighted impact."
    )

    narrative = (
        f"{record.shift_name} on {record.date} missed key productivity targets. "
        f"Primary driver was {primary_name} at {primary.get('actual', 0)} vs {primary.get('target', 0)} target. "
        f"Secondary drag came from {'; '.join(secondary_lines) if secondary_lines else 'minimal secondary variance'}. "
        f"Labor ran {round(record.labor_hours_actual - record.labor_hours_planned, 2)} hours versus plan, and freight mix was {record.freight_mix_pct}%."
    )

    return {
        "primary_driver": primary_name,
        "secondary_impacts": secondary_lines,
        "quantified_gap": quant,
        "narrative": narrative,
    }


def generate_action_plan(variance_metrics: List[Dict]) -> Dict[str, List[str]]:
    primary = identify_primary_driver(variance_metrics)
    primary_label = DISPLAY.get(primary.get("metric", ""), "throughput")

    short_term = [
        f"Run start-up huddle focused on {primary_label} standard work in first 30 minutes.",
        "Rebalance labor to critical lanes every hour based on live misses.",
        "Assign PA to verify scan and tote discipline at top miss cluster.",
    ]
    medium_term = [
        "Refresh labor planning assumptions using four-week trend by freight profile.",
        "Deploy process audit cadence for the top two recurring bridge drivers.",
        "Partner with Learning to certify associates on indirect process standards.",
    ]
    ownership = [
        "Area Manager: daily execution and bridge follow-through",
        "Process Assistant: hourly checks and barrier escalation",
        "Ops Manager: weekly structural fix tracking",
    ]
    return {"short_term": short_term, "medium_term": medium_term, "ownership": ownership}


def compare_shifts(base, other) -> Dict:
    deltas = []
    for metric, cfg in METRIC_CONFIG.items():
        base_var = getattr(base, metric) - getattr(base, cfg["target"])
        other_var = getattr(other, metric) - getattr(other, cfg["target"])
        delta = round(other_var - base_var, 2)
        deltas.append((metric, delta))

    deltas.sort(key=lambda x: x[1])
    worst = deltas[0]
    best = deltas[-1]

    summary = (
        f"{other.shift_name} versus {base.shift_name}: largest negative swing was {DISPLAY[worst[0]]} ({worst[1]} points), "
        f"while strongest improvement was {DISPLAY[best[0]]} (+{best[1]} points)."
    )
    coaching = [
        f"Coach standard work on {DISPLAY[worst[0]]} execution and pace control.",
        "Review hourly labor moves with PA to reduce late-shift drift.",
    ]
    recognition = [
        f"Recognize team for improved {DISPLAY[best[0]]} outcomes.",
        "Call out associates with highest quality and scan compliance.",
    ]
    return {"summary": summary, "coaching_focus": coaching, "recognition": recognition}
