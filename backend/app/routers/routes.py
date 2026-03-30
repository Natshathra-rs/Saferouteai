"""Routing endpoints."""

from fastapi import APIRouter, HTTPException

from app.models.schemas import RouteRequest
from app.services.routing import get_routes

router = APIRouter()


@router.post("/routes")
async def fetch_routes(request: RouteRequest):
    """Fetch multiple route options from OSRM API."""
    routes = await get_routes(
        request.origin_lat,
        request.origin_lon,
        request.dest_lat,
        request.dest_lon,
        request.alternatives,
    )
    if not routes:
        raise HTTPException(status_code=500, detail="Failed to fetch routes")
    return {"routes": routes}
