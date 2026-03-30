// SafeRoute AI - Main Application Component

import SearchPanel from "./components/SearchPanel";
import RouteCards from "./components/RouteCards";
import ExplanationPanel from "./components/ExplanationPanel";
import MapView from "./components/MapView";
import SOSButton from "./components/SOSButton";
import AlertBanner from "./components/AlertBanner";

import "leaflet/dist/leaflet.css";
import "./App.css";

function App() {
  return (
    <div className="h-screen w-screen bg-gray-950 text-white overflow-hidden flex">
      {/* Left Sidebar */}
      <div className="w-96 flex-shrink-0 h-full flex flex-col gap-3 p-4 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-700">
        <SearchPanel />
        <AlertBanner />
        <RouteCards />
        <ExplanationPanel />
      </div>

      {/* Map Area */}
      <div className="flex-1 h-full p-4 pl-0">
        <MapView />
      </div>

      {/* SOS Floating Button */}
      <SOSButton />
    </div>
  );
}

export default App;
