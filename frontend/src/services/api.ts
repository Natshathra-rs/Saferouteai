// API service for SafeRoute AI backend communication

import axios from "axios";
import type { GeocodeResult, OptimizeResponse, TimeOfDay } from "../types";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Geocode an address to coordinates
export async function geocodeAddress(address: string): Promise<GeocodeResult> {
  const response = await api.post("/geocode", { address });
  return response.data;
}

// Get optimized routes with safety scores
export async function getOptimizedRoutes(
  originLat: number,
  originLon: number,
  destLat: number,
  destLon: number,
  timeOfDay: TimeOfDay = "day"
): Promise<OptimizeResponse> {
  const response = await api.post("/optimize-route", {
    origin_lat: originLat,
    origin_lon: originLon,
    dest_lat: destLat,
    dest_lon: destLon,
    time_of_day: timeOfDay,
  });
  return response.data;
}

// Send SOS alert
export async function sendSOSAlert(
  lat: number,
  lon: number,
  phoneNumber: string,
  message: string = ""
): Promise<{ success: boolean; message: string }> {
  const response = await api.post("/sos", {
    lat,
    lon,
    phone_number: phoneNumber,
    message,
  });
  return response.data;
}

// Get safety score for a specific location
export async function getSafetyScore(
  lat: number,
  lon: number,
  timeOfDay: TimeOfDay = "day"
) {
  const response = await api.post("/safety-score", {
    lat,
    lon,
    time_of_day: timeOfDay,
  });
  return response.data;
}
