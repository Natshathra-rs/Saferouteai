"""SafeRoute AI - Safety-First Navigation System Backend."""

import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import geocode, optimize, routes, safety, sos

# Load environment variables
load_dotenv()

app = FastAPI(
    title="SafeRoute AI",
    description="Safety-First Navigation System API",
    version="1.0.0",
)

# CORS configuration
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000",
    os.getenv("FRONTEND_URL", ""),
]
# Filter out empty strings
origins = [o for o in origins if o]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins + ["*"],  # Allow all for demo purposes
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(geocode.router, tags=["Geocoding"])
app.include_router(routes.router, tags=["Routing"])
app.include_router(safety.router, tags=["Safety"])
app.include_router(optimize.router, tags=["Optimization"])
app.include_router(sos.router, tags=["SOS"])


@app.get("/")
async def root():
    """Health check endpoint."""
    return {
        "name": "SafeRoute AI",
        "version": "1.0.0",
        "status": "running",
        "description": "Safety-First Navigation System",
    }


@app.get("/health")
async def health():
    """Health check endpoint."""
    return {"status": "healthy"}
