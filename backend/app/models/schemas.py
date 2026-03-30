"""Pydantic models for request/response schemas."""

from pydantic import BaseModel


class GeocodeRequest(BaseModel):
    address: str


class GeocodeResponse(BaseModel):
    lat: float
    lon: float
    display_name: str


class RouteRequest(BaseModel):
    origin_lat: float
    origin_lon: float
    dest_lat: float
    dest_lon: float
    alternatives: bool = True


class Waypoint(BaseModel):
    lat: float
    lon: float


class RouteSegment(BaseModel):
    start: Waypoint
    end: Waypoint
    distance: float
    duration: float


class SafetyMetrics(BaseModel):
    crime_rate: float
    lighting_score: float
    cctv_coverage: float
    police_proximity: float
    crowd_density: float
    time_multiplier: float
    overall_score: float


class RouteInfo(BaseModel):
    geometry: list[list[float]]  # List of [lat, lon] pairs
    distance: float  # in meters
    duration: float  # in seconds
    safety_score: float
    safety_metrics: SafetyMetrics
    classification: str  # "safest", "balanced", "fastest"
    tags: list[str]
    explanation: str
    color: str  # "green", "yellow", "red"


class OptimizeRequest(BaseModel):
    origin_lat: float
    origin_lon: float
    dest_lat: float
    dest_lon: float
    time_of_day: str = "day"  # "day" or "night"


class OptimizeResponse(BaseModel):
    routes: list[RouteInfo]
    risk_zones: list[dict]
    origin: GeocodeResponse | None = None
    destination: GeocodeResponse | None = None


class SafetyScoreRequest(BaseModel):
    lat: float
    lon: float
    time_of_day: str = "day"


class SafetyScoreResponse(BaseModel):
    safety_score: float
    metrics: SafetyMetrics
    tags: list[str]


class SOSRequest(BaseModel):
    lat: float
    lon: float
    phone_number: str
    message: str = ""


class SOSResponse(BaseModel):
    success: bool
    message: str
