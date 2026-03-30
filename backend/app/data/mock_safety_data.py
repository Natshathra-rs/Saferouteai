"""
Mock safety data for SafeRoute AI.
Contains crime rates, lighting scores, CCTV coverage, police proximity,
and crowd density data indexed by geographic zones.
"""

import random

# Pre-generated mock safety data for different geographic zones
# Each zone is identified by a grid cell (lat_bin, lon_bin) rounded to 2 decimal places

CRIME_DATA = {
    "high_crime_zones": [
        {"lat": 12.97, "lon": 77.59, "crime_rate": 0.85, "label": "High crime area"},
        {"lat": 12.96, "lon": 77.60, "crime_rate": 0.75, "label": "Moderate-high crime"},
        {"lat": 12.98, "lon": 77.58, "crime_rate": 0.90, "label": "Very high crime area"},
        {"lat": 12.95, "lon": 77.61, "crime_rate": 0.65, "label": "Moderate crime"},
        {"lat": 28.63, "lon": 77.22, "crime_rate": 0.80, "label": "High crime area"},
        {"lat": 28.65, "lon": 77.23, "crime_rate": 0.70, "label": "Moderate-high crime"},
        {"lat": 19.07, "lon": 72.87, "crime_rate": 0.75, "label": "Moderate-high crime"},
        {"lat": 19.08, "lon": 72.88, "crime_rate": 0.85, "label": "High crime area"},
        {"lat": 40.71, "lon": -74.00, "crime_rate": 0.60, "label": "Moderate crime"},
        {"lat": 40.72, "lon": -73.99, "crime_rate": 0.80, "label": "High crime area"},
        {"lat": 51.51, "lon": -0.13, "crime_rate": 0.55, "label": "Moderate crime"},
        {"lat": 51.52, "lon": -0.12, "crime_rate": 0.70, "label": "Moderate-high crime"},
    ],
    "low_crime_zones": [
        {"lat": 12.99, "lon": 77.57, "crime_rate": 0.15, "label": "Low crime area"},
        {"lat": 13.00, "lon": 77.56, "crime_rate": 0.10, "label": "Very safe area"},
        {"lat": 28.61, "lon": 77.21, "crime_rate": 0.20, "label": "Low crime area"},
        {"lat": 19.06, "lon": 72.86, "crime_rate": 0.15, "label": "Low crime area"},
        {"lat": 40.75, "lon": -73.98, "crime_rate": 0.20, "label": "Low crime area"},
        {"lat": 51.50, "lon": -0.14, "crime_rate": 0.10, "label": "Very safe area"},
    ],
}

LIGHTING_DATA = {
    "well_lit": [
        {"lat": 12.99, "lon": 77.57, "score": 0.95, "type": "Street lights + commercial"},
        {"lat": 13.00, "lon": 77.56, "score": 0.90, "type": "Street lights"},
        {"lat": 28.61, "lon": 77.21, "score": 0.85, "type": "Street lights"},
        {"lat": 19.06, "lon": 72.86, "score": 0.90, "type": "Street lights + commercial"},
        {"lat": 40.75, "lon": -73.98, "score": 0.95, "type": "Full commercial lighting"},
        {"lat": 51.50, "lon": -0.14, "score": 0.90, "type": "Street lights"},
    ],
    "poorly_lit": [
        {"lat": 12.97, "lon": 77.59, "score": 0.25, "type": "Sparse lighting"},
        {"lat": 12.96, "lon": 77.60, "score": 0.30, "type": "Intermittent lighting"},
        {"lat": 12.98, "lon": 77.58, "score": 0.15, "type": "No street lights"},
        {"lat": 28.63, "lon": 77.22, "score": 0.20, "type": "Sparse lighting"},
        {"lat": 19.07, "lon": 72.87, "score": 0.30, "type": "Intermittent lighting"},
        {"lat": 40.71, "lon": -74.00, "score": 0.35, "type": "Sparse lighting"},
        {"lat": 51.51, "lon": -0.13, "score": 0.40, "type": "Intermittent lighting"},
    ],
}

CCTV_DATA = {
    "high_coverage": [
        {"lat": 12.99, "lon": 77.57, "coverage": 0.90, "cameras": 12},
        {"lat": 13.00, "lon": 77.56, "coverage": 0.85, "cameras": 10},
        {"lat": 28.61, "lon": 77.21, "coverage": 0.80, "cameras": 8},
        {"lat": 19.06, "lon": 72.86, "coverage": 0.85, "cameras": 9},
        {"lat": 40.75, "lon": -73.98, "coverage": 0.95, "cameras": 15},
        {"lat": 51.50, "lon": -0.14, "coverage": 0.90, "cameras": 14},
    ],
    "low_coverage": [
        {"lat": 12.97, "lon": 77.59, "coverage": 0.15, "cameras": 1},
        {"lat": 12.96, "lon": 77.60, "coverage": 0.20, "cameras": 2},
        {"lat": 12.98, "lon": 77.58, "coverage": 0.10, "cameras": 0},
        {"lat": 28.63, "lon": 77.22, "coverage": 0.15, "cameras": 1},
        {"lat": 19.07, "lon": 72.87, "coverage": 0.25, "cameras": 2},
        {"lat": 40.71, "lon": -74.00, "coverage": 0.20, "cameras": 2},
        {"lat": 51.51, "lon": -0.13, "coverage": 0.30, "cameras": 3},
    ],
}

POLICE_DATA = {
    "stations": [
        {"lat": 12.99, "lon": 77.57, "name": "Central Police Station", "proximity_score": 0.95},
        {"lat": 13.01, "lon": 77.55, "name": "North Police Station", "proximity_score": 0.80},
        {"lat": 12.95, "lon": 77.62, "name": "East Police Station", "proximity_score": 0.70},
        {"lat": 28.62, "lon": 77.22, "name": "Delhi Central PS", "proximity_score": 0.85},
        {"lat": 19.05, "lon": 72.87, "name": "Mumbai Central PS", "proximity_score": 0.90},
        {"lat": 40.74, "lon": -73.99, "name": "NYPD Precinct", "proximity_score": 0.85},
        {"lat": 51.50, "lon": -0.13, "name": "Met Police Station", "proximity_score": 0.90},
    ],
}


def get_zone_key(lat: float, lon: float) -> tuple[float, float]:
    """Round coordinates to create a zone key."""
    return (round(lat, 2), round(lon, 2))


def get_crime_rate(lat: float, lon: float) -> float:
    """Get crime rate for a location. Returns value between 0 (no crime) and 1 (max crime)."""
    zone = get_zone_key(lat, lon)
    for item in CRIME_DATA["high_crime_zones"]:
        if abs(item["lat"] - zone[0]) < 0.02 and abs(item["lon"] - zone[1]) < 0.02:
            return item["crime_rate"]
    for item in CRIME_DATA["low_crime_zones"]:
        if abs(item["lat"] - zone[0]) < 0.02 and abs(item["lon"] - zone[1]) < 0.02:
            return item["crime_rate"]
    # Default: generate a pseudo-random but deterministic value based on location
    random.seed(int(abs(lat * 1000) + abs(lon * 1000)))
    return round(random.uniform(0.2, 0.6), 2)


def get_lighting_score(lat: float, lon: float) -> float:
    """Get lighting score for a location. Returns value between 0 (dark) and 1 (well-lit)."""
    zone = get_zone_key(lat, lon)
    for item in LIGHTING_DATA["well_lit"]:
        if abs(item["lat"] - zone[0]) < 0.02 and abs(item["lon"] - zone[1]) < 0.02:
            return item["score"]
    for item in LIGHTING_DATA["poorly_lit"]:
        if abs(item["lat"] - zone[0]) < 0.02 and abs(item["lon"] - zone[1]) < 0.02:
            return item["score"]
    random.seed(int(abs(lat * 1000) + abs(lon * 1000)) + 1)
    return round(random.uniform(0.3, 0.8), 2)


def get_cctv_coverage(lat: float, lon: float) -> float:
    """Get CCTV coverage score for a location. Returns value between 0 and 1."""
    zone = get_zone_key(lat, lon)
    for item in CCTV_DATA["high_coverage"]:
        if abs(item["lat"] - zone[0]) < 0.02 and abs(item["lon"] - zone[1]) < 0.02:
            return item["coverage"]
    for item in CCTV_DATA["low_coverage"]:
        if abs(item["lat"] - zone[0]) < 0.02 and abs(item["lon"] - zone[1]) < 0.02:
            return item["coverage"]
    random.seed(int(abs(lat * 1000) + abs(lon * 1000)) + 2)
    return round(random.uniform(0.2, 0.7), 2)


def get_police_proximity(lat: float, lon: float) -> float:
    """Get police proximity score. Returns value between 0 (far) and 1 (near station)."""
    best_score = 0.0
    for station in POLICE_DATA["stations"]:
        dist = ((lat - station["lat"]) ** 2 + (lon - station["lon"]) ** 2) ** 0.5
        # Score decreases with distance, max effective range ~0.1 degrees (~10km)
        proximity = max(0, 1 - (dist / 0.1)) * station["proximity_score"]
        best_score = max(best_score, proximity)
    if best_score == 0.0:
        random.seed(int(abs(lat * 1000) + abs(lon * 1000)) + 3)
        return round(random.uniform(0.1, 0.5), 2)
    return round(best_score, 2)


def get_crowd_density(lat: float, lon: float, is_night: bool = False) -> float:
    """Get crowd density score. Higher is safer (more people around)."""
    random.seed(int(abs(lat * 1000) + abs(lon * 1000)) + 4)
    base_density = random.uniform(0.3, 0.9)
    if is_night:
        base_density *= 0.4  # Much fewer people at night
    return round(min(1.0, base_density), 2)


def get_risk_zones() -> list[dict]:
    """Return list of high-risk zones for heatmap display."""
    zones = []
    for item in CRIME_DATA["high_crime_zones"]:
        zones.append({
            "lat": item["lat"],
            "lon": item["lon"],
            "intensity": item["crime_rate"],
            "label": item["label"],
        })
    return zones
