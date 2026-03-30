// Zustand store for SafeRoute AI state management

import { create } from "zustand";
import type { GeocodeResult, OptimizeResponse, RouteInfo, TimeOfDay } from "../types";
import { geocodeAddress, getOptimizedRoutes, sendSOSAlert } from "../services/api";

interface AppState {
  // Search inputs
  origin: string;
  destination: string;
  timeOfDay: TimeOfDay;

  // Geocoded results
  originCoords: GeocodeResult | null;
  destCoords: GeocodeResult | null;

  // Route data
  routeData: OptimizeResponse | null;
  selectedRoute: RouteInfo | null;
  selectedRouteIndex: number;

  // UI state
  isLoading: boolean;
  error: string | null;
  showSOS: boolean;
  showExplanation: boolean;
  showHeatmap: boolean;

  // SOS state
  sosPhone: string;
  sosMessage: string;
  sosResult: { success: boolean; message: string } | null;
  sosSending: boolean;

  // Actions
  setOrigin: (origin: string) => void;
  setDestination: (destination: string) => void;
  setTimeOfDay: (time: TimeOfDay) => void;
  setShowSOS: (show: boolean) => void;
  setShowExplanation: (show: boolean) => void;
  setShowHeatmap: (show: boolean) => void;
  setSOSPhone: (phone: string) => void;
  setSOSMessage: (message: string) => void;
  selectRoute: (index: number) => void;
  searchRoutes: () => Promise<void>;
  triggerSOS: () => Promise<void>;
  clearError: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  // Initial state
  origin: "",
  destination: "",
  timeOfDay: "day",
  originCoords: null,
  destCoords: null,
  routeData: null,
  selectedRoute: null,
  selectedRouteIndex: 0,
  isLoading: false,
  error: null,
  showSOS: false,
  showExplanation: false,
  showHeatmap: true,
  sosPhone: "",
  sosMessage: "",
  sosResult: null,
  sosSending: false,

  // Simple setters
  setOrigin: (origin) => set({ origin }),
  setDestination: (destination) => set({ destination }),
  setTimeOfDay: (time) => {
    set({ timeOfDay: time });
    // Re-search if we already have routes
    const state = get();
    if (state.originCoords && state.destCoords) {
      setTimeout(() => get().searchRoutes(), 100);
    }
  },
  setShowSOS: (show) => set({ showSOS: show, sosResult: null }),
  setShowExplanation: (show) => set({ showExplanation: show }),
  setShowHeatmap: (show) => set({ showHeatmap: show }),
  setSOSPhone: (phone) => set({ sosPhone: phone }),
  setSOSMessage: (message) => set({ sosMessage: message }),

  selectRoute: (index) => {
    const state = get();
    if (state.routeData && state.routeData.routes[index]) {
      set({
        selectedRouteIndex: index,
        selectedRoute: state.routeData.routes[index],
        showExplanation: true,
      });
    }
  },

  clearError: () => set({ error: null }),

  // Search for routes
  searchRoutes: async () => {
    const state = get();
    if (!state.origin || !state.destination) {
      set({ error: "Please enter both origin and destination" });
      return;
    }

    set({ isLoading: true, error: null, routeData: null, selectedRoute: null });

    try {
      // Geocode origin and destination
      const [originResult, destResult] = await Promise.all([
        geocodeAddress(state.origin),
        geocodeAddress(state.destination),
      ]);

      set({ originCoords: originResult, destCoords: destResult });

      // Get optimized routes
      const routeData = await getOptimizedRoutes(
        originResult.lat,
        originResult.lon,
        destResult.lat,
        destResult.lon,
        state.timeOfDay
      );

      set({
        routeData,
        selectedRoute: routeData.routes[0] || null,
        selectedRouteIndex: 0,
        isLoading: false,
        showExplanation: true,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to find routes. Please try again.";
      set({
        error: errorMessage,
        isLoading: false,
      });
    }
  },

  // Trigger SOS alert
  triggerSOS: async () => {
    const state = get();
    if (!state.sosPhone) {
      set({ sosResult: { success: false, message: "Please enter a phone number" } });
      return;
    }

    set({ sosSending: true });

    try {
      // Try to get current location
      let lat = 0;
      let lon = 0;

      if (state.originCoords) {
        lat = state.originCoords.lat;
        lon = state.originCoords.lon;
      }

      // Try browser geolocation
      try {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
        });
        lat = position.coords.latitude;
        lon = position.coords.longitude;
      } catch {
        // Use origin coords or default
        if (lat === 0 && lon === 0) {
          lat = 12.9716;
          lon = 77.5946;
        }
      }

      const result = await sendSOSAlert(lat, lon, state.sosPhone, state.sosMessage);
      set({ sosResult: result, sosSending: false });
    } catch {
      set({
        sosResult: { success: false, message: "Failed to send SOS. Please call emergency services directly." },
        sosSending: false,
      });
    }
  },
}));
