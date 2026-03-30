"""Safety scoring endpoint."""

from fastapi import APIRouter

from app.models.schemas import SafetyScoreRequest, SafetyScoreResponse
from app.services.safety import calculate_segment_safety, generate_tags

router = APIRouter()


@router.post("/safety-score", response_model=SafetyScoreResponse)
async def get_safety_score(request: SafetyScoreRequest):
    """Calculate safety score for a specific location."""
    metrics = calculate_segment_safety(request.lat, request.lon, request.time_of_day)
    tags = generate_tags(metrics, request.time_of_day)

    return SafetyScoreResponse(
        safety_score=metrics["overall_score"],
        metrics=metrics,
        tags=tags,
    )
