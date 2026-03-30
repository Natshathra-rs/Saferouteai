// Route cards component displaying safety scores and route details

import { Shield, Clock, MapPin, ChevronRight } from "lucide-react";
import { useStore } from "../store/useStore";
import type { RouteInfo } from "../types";

function formatDistance(meters: number): string {
  if (meters >= 1000) {
    return `${(meters / 1000).toFixed(1)} km`;
  }
  return `${Math.round(meters)} m`;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const remainMins = mins % 60;
    return `${hrs}h ${remainMins}m`;
  }
  return `${mins} min`;
}

function getClassificationIcon(classification: string): string {
  switch (classification) {
    case "safest": return "🟢";
    case "balanced": return "🟡";
    case "fastest": return "🔴";
    default: return "⚪";
  }
}

function getClassificationLabel(classification: string): string {
  switch (classification) {
    case "safest": return "Safest Route";
    case "balanced": return "Balanced Route";
    case "fastest": return "Fastest Route";
    default: return "Route";
  }
}

function getSafetyColor(score: number): string {
  if (score >= 0.7) return "text-emerald-400";
  if (score >= 0.4) return "text-yellow-400";
  return "text-red-400";
}

function getSafetyBg(score: number): string {
  if (score >= 0.7) return "bg-emerald-500/10 border-emerald-500/30";
  if (score >= 0.4) return "bg-yellow-500/10 border-yellow-500/30";
  return "bg-red-500/10 border-red-500/30";
}

interface RouteCardProps {
  route: RouteInfo;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}

function RouteCard({ route, isSelected, onSelect }: RouteCardProps) {
  const safetyPercent = Math.round(route.safety_score * 100);

  return (
    <button
      onClick={onSelect}
      className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
        isSelected
          ? `${getSafetyBg(route.safety_score)} shadow-lg`
          : "bg-gray-800/50 border-gray-700/50 hover:border-gray-600/50 hover:bg-gray-800/80"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">{getClassificationIcon(route.classification)}</span>
          <span className="text-sm font-semibold text-white">
            {getClassificationLabel(route.classification)}
          </span>
        </div>
        <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? "rotate-90 text-emerald-400" : "text-gray-500"}`} />
      </div>

      {/* Safety Score */}
      <div className="flex items-center gap-3 mb-3">
        <div className={`flex items-center gap-1.5 ${getSafetyColor(route.safety_score)}`}>
          <Shield className="w-4 h-4" />
          <span className="text-xl font-bold">{safetyPercent}%</span>
        </div>
        <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{
              width: `${safetyPercent}%`,
              background: route.color,
              boxShadow: `0 0 10px ${route.color}`,
            }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
        <span className="flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          {formatDistance(route.distance)}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {formatDuration(route.duration)}
        </span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {route.tags.map((tag, i) => (
          <span
            key={i}
            className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              tag.includes("risk") || tag.includes("Avoid") || tag.includes("Poorly") || tag.includes("Isolated")
                ? "bg-red-500/15 text-red-400"
                : tag.includes("Recommended") || tag.includes("Low") || tag.includes("Well")
                ? "bg-emerald-500/15 text-emerald-400"
                : "bg-gray-700/50 text-gray-300"
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </button>
  );
}

export default function RouteCards() {
  const { routeData, selectedRouteIndex, selectRoute } = useStore();

  if (!routeData || routeData.routes.length === 0) return null;

  return (
    <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-4 shadow-2xl">
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
        Route Options ({routeData.routes.length})
      </h2>
      <div className="space-y-2">
        {routeData.routes.map((route, index) => (
          <RouteCard
            key={index}
            route={route}
            index={index}
            isSelected={selectedRouteIndex === index}
            onSelect={() => selectRoute(index)}
          />
        ))}
      </div>
    </div>
  );
}
