"""SOS emergency alert endpoint."""

from fastapi import APIRouter

from app.models.schemas import SOSRequest, SOSResponse
from app.services.sos import send_sos_alert

router = APIRouter()


@router.post("/sos", response_model=SOSResponse)
async def sos(request: SOSRequest):
    """Send SOS alert with live location."""
    result = await send_sos_alert(
        request.lat,
        request.lon,
        request.phone_number,
        request.message,
    )
    return SOSResponse(**result)
