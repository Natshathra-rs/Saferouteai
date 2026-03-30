// SafeRoute AI Type Definitions

export interface GeocodeResult {
  lat: number;
  lon: number;
  display_name: string;
}

export interface SafetyMetrics {
  crime_rate: number;
  lighting_score: number;
  cctv_coverage: number;
  police_proximity: number;
  crowd_density: number;
  time_multiplier: number;
  overall_score: number;
}

export interface RouteInfo {
  geometry: [number, number][];
  distance: number;
  duration: number;
  safety_score: number;
  safety_metrics: SafetyMetrics;
  classification: "safest" | "balanced" | "fastest";
  tags: string[];
  explanation: string;
  color: string;
}

export interface RiskZone {
  lat: number;
  lon: number;
  intensity: number;
  label: string;
}

export interface OptimizeResponse {
  routes: RouteInfo[];
  risk_zones: RiskZone[];
}

export type TimeOfDay = "day" | "night";
