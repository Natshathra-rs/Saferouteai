"""Safety scoring service for route segments."""

import numpy as np

from app.data.mock_safety_data import (
    get_crime_rate,
    get_crowd_density,
    get_cctv_coverage,
    get_lighting_score,
    get_police_proximity,
)

# Safety scoring weights
WEIGHTS = {
    "crime": 0.30,
    "lighting": 0.20,
    "cctv": 0.20,
    "police": 0.15,
    "crowd": 0.15,
}

# Time-of-day multipliers
TIME_MULTIPLIERS = {
    "day": 1.0,
    "night": 0.65,
}


def calculate_segment_safety(lat: float, lon: float, time_of_day: str = "day") -> dict:
    """Calculate safety score for a single point/segment."""
    is_night = time_of_day == "night"
    time_multiplier = TIME_MULTIPLIERS.get(time_of_day, 1.0)

    crime_rate = get_crime_rate(lat, lon)
    lighting = get_lighting_score(lat, lon)
    cctv = get_cctv_coverage(lat, lon)
    police = get_police_proximity(lat, lon)
    crowd = get_crowd_density(lat, lon, is_night=is_night)

    # Calculate weighted safety score
    raw_score = (
        WEIGHTS["crime"] * (1 - crime_rate)
        + WEIGHTS["lighting"] * lighting
        + WEIGHTS["cctv"] * cctv
        + WEIGHTS["police"] * police
        + WEIGHTS["crowd"] * crowd
    )

    # Apply time multiplier
    overall_score = round(raw_score * time_multiplier, 2)

    return {
        "crime_rate": crime_rate,
        "lighting_score": lighting,
        "cctv_coverage": cctv,
        "police_proximity": police,
        "crowd_density": crowd,
        "time_multiplier": time_multiplier,
        "overall_score": max(0.0, min(1.0, overall_score)),
    }


def calculate_route_safety(geometry: list[list[float]], time_of_day: str = "day") -> dict:
    """Calculate aggregate safety score for an entire route."""
    if not geometry:
        return calculate_segment_safety(0, 0, time_of_day)

    # Sample points along the route (every N points to keep it fast)
    sample_interval = max(1, len(geometry) // 15)
    sample_points = geometry[::sample_interval]

    # Ensure we include start and end
    if geometry[-1] not in sample_points:
        sample_points.append(geometry[-1])

    segment_scores = []
    for point in sample_points:
        score = calculate_segment_safety(point[0], point[1], time_of_day)
        segment_scores.append(score)

    # Aggregate scores using numpy
    metrics = {
        "crime_rate": float(np.mean([s["crime_rate"] for s in segment_scores])),
        "lighting_score": float(np.mean([s["lighting_score"] for s in segment_scores])),
        "cctv_coverage": float(np.mean([s["cctv_coverage"] for s in segment_scores])),
        "police_proximity": float(np.mean([s["police_proximity"] for s in segment_scores])),
        "crowd_density": float(np.mean([s["crowd_density"] for s in segment_scores])),
        "time_multiplier": TIME_MULTIPLIERS.get(time_of_day, 1.0),
        "overall_score": float(np.mean([s["overall_score"] for s in segment_scores])),
    }

    # Round all values
    for key in metrics:
        metrics[key] = round(metrics[key], 2)

    return metrics


def generate_tags(metrics: dict, time_of_day: str = "day") -> list[str]:
    """Generate human-readable safety tags for a route."""
    tags = []

    if metrics["lighting_score"] >= 0.7:
        tags.append("Well-lit")
    elif metrics["lighting_score"] < 0.35:
        tags.append("Poorly lit")

    if metrics["crime_rate"] <= 0.3:
        tags.append("Low risk")
    elif metrics["crime_rate"] >= 0.7:
        tags.append("High risk area")

    if metrics["cctv_coverage"] >= 0.7:
        tags.append("CCTV monitored")

    if metrics["police_proximity"] >= 0.6:
        tags.append("Near police station")

    if metrics["crowd_density"] >= 0.6:
        tags.append("Populated area")
    elif metrics["crowd_density"] < 0.3:
        tags.append("Isolated area")

    if time_of_day == "night" and metrics["overall_score"] < 0.4:
        tags.append("Avoid at night")

    if metrics["overall_score"] >= 0.7:
        tags.append("Recommended")

    return tags


def generate_explanation(metrics: dict, classification: str, time_of_day: str = "day") -> str:
    """Generate a human-readable explanation for why a route has its safety rating."""
    explanations = []

    if classification == "safest":
        explanations.append("This route prioritizes your safety with the best overall safety score.")
    elif classification == "balanced":
        explanations.append("This route offers a good balance between safety and travel time.")
    else:
        explanations.append("This is the fastest route but may pass through less safe areas.")

    # Add specific reasons
    if metrics["lighting_score"] >= 0.7:
        explanations.append("The path is well-lit with consistent street lighting.")
    elif metrics["lighting_score"] < 0.35:
        explanations.append("⚠️ Parts of this route have poor lighting coverage.")

    if metrics["crime_rate"] <= 0.3:
        explanations.append("The area has historically low crime rates.")
    elif metrics["crime_rate"] >= 0.6:
        explanations.append("⚠️ Some segments pass through higher crime zones.")

    if metrics["cctv_coverage"] >= 0.6:
        explanations.append("Good CCTV surveillance coverage along the route.")

    if metrics["police_proximity"] >= 0.5:
        explanations.append("Police stations are nearby for quick response.")

    if time_of_day == "night":
        explanations.append("🌙 Night-time travel — safety scores are adjusted for reduced visibility and activity.")

    return " ".join(explanations)
