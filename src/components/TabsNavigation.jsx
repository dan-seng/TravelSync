import { useState } from "react";
import { Plane, Hotel, Cloud, Map, DollarSign } from "lucide-react"; 
import FlightSection from "./FlightSection";
import HotelSection from "./HotelSection";
import MapView from "./MapView";
import WeatherView from "./WeatherView";
import CurrencyConverter from "./CurrencyConverter";

export default function TabsNavigation() {
  const [activeTab, setActiveTab] = useState("Flights");

  const renderContent = () => {
    switch (activeTab) {
      case "Flights":
        return <FlightSection />;
      case "Hotels":
        return <HotelSection />;
      case "Weather":
        return <WeatherView />;
      case "Map":
        return <MapView />;
      case "Currency":
        return <CurrencyConverter />;
      default:
        return null;
    }
  };

  const tabs = [
    { name: "Flights", icon: Plane },
    { name: "Hotels", icon: Hotel },
    { name: "Weather", icon: Cloud },
    { name: "Map", icon: Map },
    { name: "Currency", icon: DollarSign },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto mt-8">
      <div className="flex items-center justify-between bg-white rounded-xl shadow-xl h-10  overflow-hidden">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.name;
          return (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center gap-2 px-6 py-3 w-full justify-center font-medium transition 
                ${isActive ? "bg-blue-600 rounded-4xl text-white" : "text-gray-600 hover:bg-gray-100"}`}
            >
              <Icon className="w-4 h-4" />
              {tab.name}
            </button>
          );
        })}
      </div>

      <div className="mt-6 bg-gray-50 p-6 rounded-lg text-gray-700 text-center shadow-sm">
        {renderContent()}
      </div>
    </div>
  );
}
