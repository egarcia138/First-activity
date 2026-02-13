from datetime import date
from types import SimpleNamespace

from app.services import calculate_variance, generate_bridge_narrative, identify_primary_driver


def sample_record():
    return SimpleNamespace(
        shift_name="Night A",
        date=date(2026, 1, 2),
        sort_rate=2950,
        sort_rate_target=3200,
        density=0.72,
        density_target=0.8,
        tote_utilization=81,
        tote_target=88,
        mp_rate=187,
        mp_target=205,
        labor_hours_planned=410,
        labor_hours_actual=428,
        freight_mix_pct=46,
        lc1_hours=87,
    )


def test_variance_calculation_orders_by_weighted_impact():
    variance = calculate_variance(sample_record())
    assert variance[0]["metric"] == "sort_rate"
    assert variance[0]["impact_score"] > variance[1]["impact_score"]


def test_primary_driver_identification():
    variance = calculate_variance(sample_record())
    driver = identify_primary_driver(variance)
    assert driver["metric"] == "sort_rate"
    assert driver["miss_type"] == "controllable"


def test_narrative_formatting_is_concise_and_exec_ready():
    record = sample_record()
    variance = calculate_variance(record)
    narrative = generate_bridge_narrative(record, variance)
    assert "Primary driver was Sort Rate" in narrative["narrative"]
    assert "--" not in narrative["narrative"]
    assert "Total gap to targets was" in narrative["quantified_gap"]
