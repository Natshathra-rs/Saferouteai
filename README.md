# SafeRoute AI - Safety-First Navigation System

A full-stack web application that prioritizes **safety over speed** using real-world signals and time-aware AI-based scoring. Built for hackathon demos with a modern dark theme UI.

![SafeRoute AI](https://img.shields.io/badge/SafeRoute-AI-00C853?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)

## Features

- **Safety-First Routing**: Routes scored based on crime data, street lighting, CCTV coverage, police proximity, and crowd density
- **Time-Aware Scoring**: Day/Night toggle dynamically adjusts safety scores
- **Route Classification**: Routes labeled as Safest (green), Balanced (yellow), or Fastest (red)
- **Interactive Dark Map**: Dark-themed Leaflet map with color-coded glowing route polylines
- **Safety Heatmap**: Visual overlay showing risk zones on the map
- **Route Explanation Panel**: "Why this route is safer" breakdown with detailed safety metrics
- **SOS Emergency Button**: Send live location via SMS (Twilio integration)
- **Smart Alerts**: Warnings when routes pass through risky zones

## Tech Stack

### Frontend
- React 19 + Vite + TypeScript
- Tailwind CSS (dark theme)
- Zustand (state management)
- Axios (API calls)
- React Leaflet (map rendering)
- Leaflet.heat (heatmap overlay)

### Backend
- Python FastAPI
- Uvicorn (ASGI server)
- HTTPX (async HTTP client)
- NumPy (scoring calculations)
- Python-dotenv (environment config)

## Project Structure

```
SafeRouteAI/
├── frontend/               # React + Vite frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   │   ├── SearchPanel.tsx
│   │   │   ├── MapView.tsx
│   │   │   ├── RouteCards.tsx
│   │   │   ├── ExplanationPanel.tsx
│   │   │   ├── SOSButton.tsx
│   │   │   └── AlertBanner.tsx
│   │   ├── store/          # Zustand state
│   │   ├── services/       # API client
│   │   ├── types/          # TypeScript types
│   │   └── App.tsx
│   ├── .env.example
│   └── package.json
├── backend/                # FastAPI backend
│   ├── app/
│   │   ├── main.py         # FastAPI app entry
│   │   ├── routers/        # API endpoints
│   │   │   ├── geocode.py
│   │   │   ├── routes.py
│   │   │   ├── safety.py
│   │   │   ├── optimize.py
│   │   │   └── sos.py
│   │   ├── services/       # Business logic
│   │   │   ├── geocoding.py
│   │   │   ├── routing.py
│   │   │   ├── safety.py
│   │   │   └── sos.py
│   │   ├── models/         # Pydantic schemas
│   │   └── data/           # Mock safety data
│   ├── .env.example
│   └── pyproject.toml
└── README.md
```

## Setup & Installation

### Prerequisites
- Node.js 18+
- Python 3.10+
- Poetry (Python package manager)

### Backend Setup

```bash
cd backend

# Install dependencies
poetry install

# Copy environment file
cp .env.example .env

# Start development server
poetry run uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`
API docs at `http://localhost:8000/docs`

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/geocode` | POST | Convert address to coordinates (Nominatim) |
| `/routes` | POST | Fetch route options (OSRM) |
| `/safety-score` | POST | Calculate safety score for a location |
| `/optimize-route` | POST | Get routes with safety scores and classifications |
| `/sos` | POST | Send SOS emergency alert (Twilio) |

## Safety Scoring Formula

```
SafetyScore = w1*(1 - crime_rate) + w2*(lighting) + w3*(cctv) + w4*(police) + w5*(crowd)
```

**Weights**: Crime (30%), Lighting (20%), CCTV (20%), Police (15%), Crowd (15%)

**Time Multiplier**: Night reduces safety scores by 35%

## External APIs

- **OpenStreetMap** - Map tiles
- **OSRM** - Route calculation
- **Nominatim** - Geocoding
- **Twilio** - SMS for SOS (optional, works in demo mode without credentials)

## Environment Variables

### Backend (.env)
```
FRONTEND_URL=http://localhost:5173
TWILIO_ACCOUNT_SID=your_sid      # Optional
TWILIO_AUTH_TOKEN=your_token      # Optional
TWILIO_FROM_NUMBER=+1234567890    # Optional
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:8000
```

## Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy the `dist` folder to Vercel
```

### Backend (Render)
- Set Python version to 3.10+
- Build command: `pip install poetry && poetry install`
- Start command: `poetry run uvicorn app.main:app --host 0.0.0.0 --port $PORT`

## License

MIT
