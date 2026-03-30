// Search panel component for origin/destination input and time toggle

import { MapPin, Navigation, Search, Loader2, Sun, Moon } from "lucide-react";
import { useStore } from "../store/useStore";

export default function SearchPanel() {
  const {
    origin,
    destination,
    timeOfDay,
    isLoading,
    setOrigin,
    setDestination,
    setTimeOfDay,
    searchRoutes,
  } = useStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    searchRoutes();
  };

  return (
    <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-5 shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <Navigation className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white">SafeRoute AI</h1>
          <p className="text-xs text-gray-400">Safety-First Navigation</p>
        </div>
      </div>

      <form onSubmit={handleSearch} className="space-y-3">
        {/* Origin Input */}
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
          <input
            type="text"
            placeholder="Enter origin..."
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-800/80 border border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 text-sm transition-all"
          />
        </div>

        {/* Destination Input */}
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-400" />
          <input
            type="text"
            placeholder="Enter destination..."
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-800/80 border border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 text-sm transition-all"
          />
        </div>

        {/* Time of Day Toggle */}
        <div className="flex items-center justify-between bg-gray-800/60 rounded-xl p-1">
          <button
            type="button"
            onClick={() => setTimeOfDay("day")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
              timeOfDay === "day"
                ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            <Sun className="w-4 h-4" />
            Day
          </button>
          <button
            type="button"
            onClick={() => setTimeOfDay("night")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
              timeOfDay === "night"
                ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            <Moon className="w-4 h-4" />
            Night
          </button>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          disabled={isLoading || !origin || !destination}
          className="w-full py-3 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 disabled:shadow-none"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Finding Safe Routes...
            </>
          ) : (
            <>
              <Search className="w-4 h-4" />
              Find Safe Routes
            </>
          )}
        </button>
      </form>
    </div>
  );
}
