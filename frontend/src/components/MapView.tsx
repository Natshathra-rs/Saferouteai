// Map component with route polylines, heatmap overlay, and markers

import { useEffect, useRef, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Polyline,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { useStore } from "../store/useStore";
import type { RouteInfo } from "../types";

// Fix Leaflet default marker icons
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Custom marker icons
const originIcon = new L.DivIcon({
  html: `<div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#10b981,#06b6d4);border:3px solid white;box-shadow:0 0 15px rgba(16,185,129,0.6);display:flex;align-items:center;justify-content:center"><svg width="14" height="14" viewBox="0 0 24 24" fill="white"><circle cx="12" cy="12" r="8"/></svg></div>`,
  className: "",
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const destIcon = new L.DivIcon({
  html: `<div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#ef4444,#f97316);border:3px solid white;box-shadow:0 0 15px rgba(239,68,68,0.6);display:flex;align-items:center;justify-content:center"><svg width="14" height="14" viewBox="0 0 24 24" fill="white"><polygon points="12,2 22,22 2,22"/></svg></div>`,
  className: "",
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

// Heatmap layer component
function HeatmapLayer() {
  const map = useMap();
  const { routeData, showHeatmap } = useStore();
  const heatLayerRef = useRef<L.Layer | null>(null);

  useEffect(() => {
    if (heatLayerRef.current) {
      map.removeLayer(heatLayerRef.current);
      heatLayerRef.current = null;
    }

    if (!showHeatmap || !routeData?.risk_zones?.length) return;

    // Create heatmap data points
    const heatData = routeData.risk_zones.map((zone) => [
      zone.lat,
      zone.lon,
      zone.intensity,
    ]);

    // Use leaflet.heat if available
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const heat = (L as any).heatLayer(heatData, {
        radius: 35,
        blur: 25,
        maxZoom: 17,
        gradient: {
          0.2: "#0000ff",
          0.4: "#00ffff",
          0.6: "#ffff00",
          0.8: "#ff8800",
          1.0: "#ff0000",
        },
        minOpacity: 0.4,
      });
      heat.addTo(map);
      heatLayerRef.current = heat;
    } catch {
      // leaflet.heat not available - use circle markers as fallback
      const group = L.layerGroup();
      routeData.risk_zones.forEach((zone) => {
        const color =
          zone.intensity > 0.7
            ? "#ef4444"
            : zone.intensity > 0.4
            ? "#eab308"
            : "#3b82f6";
        L.circle([zone.lat, zone.lon], {
          radius: 500,
          fillColor: color,
          fillOpacity: 0.25,
          color: color,
          weight: 1,
          opacity: 0.5,
        })
          .bindPopup(
            `<div style="text-align:center"><strong>${zone.label}</strong><br/>Risk: ${Math.round(zone.intensity * 100)}%</div>`
          )
          .addTo(group);
      });
      group.addTo(map);
      heatLayerRef.current = group;
    }

    return () => {
      if (heatLayerRef.current) {
        map.removeLayer(heatLayerRef.current);
      }
    };
  }, [map, routeData, showHeatmap]);

  return null;
}

// Auto-fit map bounds to routes
function FitBounds() {
  const map = useMap();
  const { routeData, originCoords, destCoords } = useStore();

  useEffect(() => {
    if (routeData && routeData.routes.length > 0) {
      const allPoints: [number, number][] = [];
      routeData.routes.forEach((route) => {
        route.geometry.forEach((point) => {
          allPoints.push([point[0], point[1]]);
        });
      });
      if (allPoints.length > 0) {
        const bounds = L.latLngBounds(allPoints);
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    } else if (originCoords && destCoords) {
      const bounds = L.latLngBounds(
        [originCoords.lat, originCoords.lon],
        [destCoords.lat, destCoords.lon]
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [map, routeData, originCoords, destCoords]);

  return null;
}

// Animated glowing route polyline
function AnimatedRoute({
  route,
  isSelected,
  onSelect,
}: {
  route: RouteInfo;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const positions: [number, number][] = useMemo(
    () => route.geometry.map((p) => [p[0], p[1]] as [number, number]),
    [route.geometry]
  );

  return (
    <>
      {/* Glow effect (wider, semi-transparent line behind) */}
      {isSelected && (
        <Polyline
          positions={positions}
          pathOptions={{
            color: route.color,
            weight: 12,
            opacity: 0.3,
            lineCap: "round",
            lineJoin: "round",
          }}
        />
      )}
      {/* Main route line */}
      <Polyline
        positions={positions}
        pathOptions={{
          color: route.color,
          weight: isSelected ? 6 : 4,
          opacity: isSelected ? 1 : 0.5,
          lineCap: "round",
          lineJoin: "round",
          dashArray: isSelected ? undefined : "10 6",
        }}
        eventHandlers={{
          click: onSelect,
        }}
      >
        <Popup>
          <div style={{ textAlign: "center", minWidth: 150 }}>
            <strong>
              {route.classification === "safest"
                ? "🟢 Safest"
                : route.classification === "balanced"
                ? "🟡 Balanced"
                : "🔴 Fastest"}{" "}
              Route
            </strong>
            <br />
            Safety: {Math.round(route.safety_score * 100)}%
            <br />
            Distance: {(route.distance / 1000).toFixed(1)} km
            <br />
            Duration: {Math.round(route.duration / 60)} min
          </div>
        </Popup>
      </Polyline>
    </>
  );
}

export default function MapView() {
  const { routeData, originCoords, destCoords, selectedRouteIndex, selectRoute } =
    useStore();

  // Default center (Bangalore, India)
  const defaultCenter: [number, number] = [12.9716, 77.5946];
  const center = originCoords
    ? ([originCoords.lat, originCoords.lon] as [number, number])
    : defaultCenter;

  return (
    <div className="w-full h-full rounded-2xl overflow-hidden border border-gray-700/50 shadow-2xl">
      <MapContainer
        center={center}
        zoom={13}
        className="w-full h-full"
        zoomControl={false}
      >
        {/* Dark-themed map tiles */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* Heatmap overlay */}
        <HeatmapLayer />

        {/* Fit bounds to routes */}
        <FitBounds />

        {/* Route polylines - render non-selected first, selected last */}
        {routeData?.routes.map((route, index) =>
          index !== selectedRouteIndex ? (
            <AnimatedRoute
              key={`route-${index}`}
              route={route}
              isSelected={false}
              onSelect={() => selectRoute(index)}
            />
          ) : null
        )}
        {routeData?.routes[selectedRouteIndex] && (
          <AnimatedRoute
            key={`route-selected-${selectedRouteIndex}`}
            route={routeData.routes[selectedRouteIndex]}
            isSelected={true}
            onSelect={() => selectRoute(selectedRouteIndex)}
          />
        )}

        {/* Origin marker */}
        {originCoords && (
          <Marker
            position={[originCoords.lat, originCoords.lon]}
            icon={originIcon}
          >
            <Popup>
              <strong>📍 Origin</strong>
              <br />
              {originCoords.display_name}
            </Popup>
          </Marker>
        )}

        {/* Destination marker */}
        {destCoords && (
          <Marker
            position={[destCoords.lat, destCoords.lon]}
            icon={destIcon}
          >
            <Popup>
              <strong>🎯 Destination</strong>
              <br />
              {destCoords.display_name}
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
