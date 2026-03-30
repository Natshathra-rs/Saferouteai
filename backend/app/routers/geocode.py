"""Geocoding endpoint."""

from fastapi import APIRouter, HTTPException

from app.models.schemas import GeocodeRequest, GeocodeResponse
from app.services.geocoding import geocode_address

router = APIRouter()


@router.post("/geocode", response_model=GeocodeResponse)
async def geocode(request: GeocodeRequest):
    """Convert address to coordinates using Nominatim API."""
    result = await geocode_address(request.address)
    if not result:
        raise HTTPException(status_code=404, detail="Address not found")
    return GeocodeResponse(**result)
