"""Routing service using OSRM API."""

import httpx

OSRM_URL = "https://router.project-osrm.org/route/v1/driving"


async def get_routes(
    origin_lat: float,
    origin_lon: float,
    dest_lat: float,
    dest_lon: float,
    alternatives: bool = True,
) -> list[dict]:
    """Fetch route options from OSRM API."""
    # OSRM uses lon,lat format
    coordinates = f"{origin_lon},{origin_lat};{dest_lon},{dest_lat}"
    url = f"{OSRM_URL}/{coordinates}"

    params = {
        "overview": "full",
        "geometries": "geojson",
        "alternatives": "true" if alternatives else "false",
        "steps": "true",
    }

    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            response = await client.get(url, params=params)
            response.raise_for_status()
            data = response.json()

            if data.get("code") == "Ok" and data.get("routes"):
                routes = []
                for route in data["routes"]:
                    # Convert GeoJSON coordinates [lon, lat] to [lat, lon]
                    geometry = [
                        [coord[1], coord[0]]
                        for coord in route["geometry"]["coordinates"]
                    ]
                    routes.append({
                        "geometry": geometry,
                        "distance": route["distance"],
                        "duration": route["duration"],
                    })
                return routes
    except Exception as e:
        print(f"Routing error: {e}")

    # Fallback: generate mock routes if OSRM fails
    return _generate_mock_routes(origin_lat, origin_lon, dest_lat, dest_lon)


def _generate_mock_routes(
    origin_lat: float, origin_lon: float, dest_lat: float, dest_lon: float
) -> list[dict]:
    """Generate mock routes when OSRM is unavailable."""
    import numpy as np

    routes = []
    num_points = 20

    for i, offset_factor in enumerate([0.0, 0.003, -0.003]):
        lats = np.linspace(origin_lat, dest_lat, num_points)
        lons = np.linspace(origin_lon, dest_lon, num_points)

        # Add slight curve to make routes visually distinct
        mid = num_points // 2
        for j in range(num_points):
            curve = np.sin(np.pi * j / num_points) * offset_factor
            lats[j] += curve
            lons[j] += curve * 0.5

        geometry = [[float(lat), float(lon)] for lat, lon in zip(lats, lons)]

        # Calculate approximate distance using Haversine
        total_dist = 0
        for k in range(len(geometry) - 1):
            dlat = np.radians(geometry[k + 1][0] - geometry[k][0])
            dlon = np.radians(geometry[k + 1][1] - geometry[k][1])
            a = np.sin(dlat / 2) ** 2 + np.cos(np.radians(geometry[k][0])) * np.cos(
                np.radians(geometry[k + 1][0])
            ) * np.sin(dlon / 2) ** 2
            c = 2 * np.arctan2(np.sqrt(a), np.sqrt(1 - a))
            total_dist += 6371000 * c  # Earth's radius in meters

        base_duration = total_dist / 10  # ~36 km/h average speed
        duration_multipliers = [1.2, 1.0, 0.85]

        routes.append({
            "geometry": geometry,
            "distance": round(total_dist * (1 + i * 0.15), 1),
            "duration": round(base_duration * duration_multipliers[i], 1),
        })

    return routes
