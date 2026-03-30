// Route explanation panel - "Why this route is safer"

import { Info, ShieldCheck, Lightbulb, Camera, Users, Siren, X } from "lucide-react";
import { useStore } from "../store/useStore";

function MetricBar({ label, value, icon: Icon, color }: {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
}) {
  const percent = Math.round(value * 100);
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="flex items-center gap-1.5 text-gray-400">
          <Icon className="w-3.5 h-3.5" />
          {label}
        </span>
        <span className={`font-semibold ${color}`}>{percent}%</span>
      </div>
      <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${percent}%`,
            background: `linear-gradient(90deg, ${color === "text-emerald-400" ? "#10b981" : color === "text-yellow-400" ? "#eab308" : color === "text-red-400" ? "#ef4444" : "#6b7280"}, ${color === "text-emerald-400" ? "#34d399" : color === "text-yellow-400" ? "#fbbf24" : color === "text-red-400" ? "#f87171" : "#9ca3af"})`,
          }}
        />
      </div>
    </div>
  );
}

function getMetricColor(value: number, inverse: boolean = false): string {
  const v = inverse ? 1 - value : value;
  if (v >= 0.7) return "text-emerald-400";
  if (v >= 0.4) return "text-yellow-400";
  return "text-red-400";
}

export default function ExplanationPanel() {
  const { selectedRoute, showExplanation, setShowExplanation } = useStore();

  if (!selectedRoute || !showExplanation) return null;

  const metrics = selectedRoute.safety_metrics;

  return (
    <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-4 shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white">Why this route?</h3>
        </div>
        <button
          onClick={() => setShowExplanation(false)}
          className="p-1 rounded-lg hover:bg-gray-700/50 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Explanation text */}
      <p className="text-xs text-gray-300 leading-relaxed mb-4 bg-gray-800/50 rounded-lg p-3 border border-gray-700/30">
        {selectedRoute.explanation}
      </p>

      {/* Safety Metrics Breakdown */}
      <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
        Safety Breakdown
      </h4>
      <div className="space-y-3">
        <MetricBar
          label="Low Crime Rate"
          value={1 - metrics.crime_rate}
          icon={ShieldCheck}
          color={getMetricColor(metrics.crime_rate, true)}
        />
        <MetricBar
          label="Street Lighting"
          value={metrics.lighting_score}
          icon={Lightbulb}
          color={getMetricColor(metrics.lighting_score)}
        />
        <MetricBar
          label="CCTV Coverage"
          value={metrics.cctv_coverage}
          icon={Camera}
          color={getMetricColor(metrics.cctv_coverage)}
        />
        <MetricBar
          label="Police Proximity"
          value={metrics.police_proximity}
          icon={Siren}
          color={getMetricColor(metrics.police_proximity)}
        />
        <MetricBar
          label="Crowd Density"
          value={metrics.crowd_density}
          icon={Users}
          color={getMetricColor(metrics.crowd_density)}
        />
      </div>

      {/* Time Multiplier */}
      {metrics.time_multiplier < 1 && (
        <div className="mt-3 p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
          <p className="text-xs text-indigo-300 flex items-center gap-1.5">
            🌙 Night-time penalty applied ({Math.round((1 - metrics.time_multiplier) * 100)}% reduction)
          </p>
        </div>
      )}
    </div>
  );
}
