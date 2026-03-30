"""Route optimization endpoint - the main endpoint that combines routing + safety."""

from fastapi import APIRouter, HTTPException

from app.data.mock_safety_data import get_risk_zones
from app.models.schemas import OptimizeRequest, OptimizeResponse, RouteInfo
from app.services.routing import get_routes
from app.services.safety import (
    calculate_route_safety,
    generate_explanation,
    generate_tags,
)

router = APIRouter()


@router.post("/optimize-route", response_model=OptimizeResponse)
async def optimize_route(request: OptimizeRequest):
    """Fetch routes, calculate safety scores, and classify them."""
    # Fetch route options
    routes = await get_routes(
        request.origin_lat,
        request.origin_lon,
        request.dest_lat,
        request.dest_lon,
        alternatives=True,
    )

    if not routes:
        raise HTTPException(status_code=500, detail="Failed to fetch routes")

    # Calculate safety scores for each route
    scored_routes = []
    for route in routes:
        metrics = calculate_route_safety(route["geometry"], request.time_of_day)
        scored_routes.append({
            "route": route,
            "metrics": metrics,
            "safety_score": metrics["overall_score"],
        })

    # Sort by safety score (highest first)
    scored_routes.sort(key=lambda r: r["safety_score"], reverse=True)

    # Classify routes
    route_infos = []
    for i, sr in enumerate(scored_routes):
        if i == 0:
            classification = "safest"
            color = "#22c55e"  # green
        elif i == len(scored_routes) - 1:
            classification = "fastest"
            color = "#ef4444"  # red
        else:
            classification = "balanced"
            color = "#eab308"  # yellow

        tags = generate_tags(sr["metrics"], request.time_of_day)
        explanation = generate_explanation(sr["metrics"], classification, request.time_of_day)

        route_info = RouteInfo(
            geometry=sr["route"]["geometry"],
            distance=round(sr["route"]["distance"], 1),
            duration=round(sr["route"]["duration"], 1),
            safety_score=sr["safety_score"],
            safety_metrics=sr["metrics"],
            classification=classification,
            tags=tags,
            explanation=explanation,
            color=color,
        )
        route_infos.append(route_info)

    # Get risk zones for heatmap
    risk_zones = get_risk_zones()

    return OptimizeResponse(
        routes=route_infos,
        risk_zones=risk_zones,
    )
