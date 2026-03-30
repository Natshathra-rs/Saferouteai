// Floating SOS emergency button component

import { Phone, X, AlertTriangle, Loader2, Send } from "lucide-react";
import { useStore } from "../store/useStore";

export default function SOSButton() {
  const {
    showSOS,
    setShowSOS,
    sosPhone,
    setSOSPhone,
    sosMessage,
    setSOSMessage,
    sosResult,
    sosSending,
    triggerSOS,
  } = useStore();

  return (
    <>
      {/* Floating SOS Button */}
      <button
        onClick={() => setShowSOS(true)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-red-600 hover:bg-red-500 rounded-full shadow-2xl shadow-red-500/40 flex items-center justify-center transition-all duration-300 hover:scale-110 animate-pulse hover:animate-none group"
      >
        <AlertTriangle className="w-7 h-7 text-white" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
          <span className="text-red-600 text-xs font-bold">!</span>
        </span>
      </button>

      {/* SOS Modal */}
      {showSOS && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-gray-900 border border-red-500/30 rounded-2xl p-6 w-full max-w-md shadow-2xl shadow-red-500/10">
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">SOS Emergency</h3>
                  <p className="text-xs text-gray-400">Send your location for help</p>
                </div>
              </div>
              <button
                onClick={() => setShowSOS(false)}
                className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Phone Input */}
            <div className="space-y-3 mb-5">
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="tel"
                  placeholder="Emergency contact number"
                  value={sosPhone}
                  onChange={(e) => setSOSPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30 text-sm"
                />
              </div>
              <textarea
                placeholder="Additional message (optional)"
                value={sosMessage}
                onChange={(e) => setSOSMessage(e.target.value)}
                rows={2}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30 text-sm resize-none"
              />
            </div>

            {/* Send Button */}
            <button
              onClick={triggerSOS}
              disabled={sosSending || !sosPhone}
              className="w-full py-3 bg-red-600 hover:bg-red-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-red-500/20 disabled:shadow-none"
            >
              {sosSending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending Alert...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send SOS Alert
                </>
              )}
            </button>

            {/* Result */}
            {sosResult && (
              <div
                className={`mt-4 p-3 rounded-xl text-sm ${
                  sosResult.success
                    ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-300"
                    : "bg-red-500/10 border border-red-500/30 text-red-300"
                }`}
              >
                {sosResult.message}
              </div>
            )}

            {/* Emergency Numbers */}
            <div className="mt-4 p-3 bg-gray-800/50 rounded-xl">
              <p className="text-xs text-gray-400 mb-2 font-medium">Emergency Numbers:</p>
              <div className="grid grid-cols-2 gap-2 text-xs text-gray-300">
                <span>🇮🇳 India: 112</span>
                <span>🇺🇸 USA: 911</span>
                <span>🇬🇧 UK: 999</span>
                <span>🇪🇺 EU: 112</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
