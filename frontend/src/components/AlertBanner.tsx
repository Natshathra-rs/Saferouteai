// Alert banner for risk zone warnings and errors

import { AlertTriangle, X, Eye, EyeOff } from "lucide-react";
import { useStore } from "../store/useStore";

export default function AlertBanner() {
  const { error, clearError, routeData, selectedRoute, showHeatmap, setShowHeatmap } = useStore();

  // Check if selected route passes through risky zones
  const hasRiskySegments = selectedRoute && selectedRoute.safety_metrics.crime_rate > 0.6;
  const isNightRoute = selectedRoute && selectedRoute.safety_metrics.time_multiplier < 1;

  return (
    <>
      {/* Error Banner */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0" />
            <p className="text-sm text-red-300">{error}</p>
          </div>
          <button
            onClick={clearError}
            className="p-1 rounded hover:bg-red-500/20 text-red-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Risk Zone Alert */}
      {hasRiskySegments && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <p className="text-sm text-amber-300">
              ⚠️ This route passes through areas with elevated risk.
              {isNightRoute && " Extra caution advised for night travel."}
              {" "}Consider the safest route option.
            </p>
          </div>
        </div>
      )}

      {/* Heatmap Toggle */}
      {routeData && (
        <div className="flex items-center justify-end">
          <button
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              showHeatmap
                ? "bg-red-500/15 text-red-400 border border-red-500/30"
                : "bg-gray-800/50 text-gray-400 border border-gray-700/50 hover:text-gray-300"
            }`}
          >
            {showHeatmap ? (
              <>
                <EyeOff className="w-3 h-3" />
                Hide Risk Heatmap
              </>
            ) : (
              <>
                <Eye className="w-3 h-3" />
                Show Risk Heatmap
              </>
            )}
          </button>
        </div>
      )}
    </>
  );
}
