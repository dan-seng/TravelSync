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
    <div className="w-full max-w-6xl mx-auto px-2 sm:px-4 mt-4 sm:mt-8">
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between bg-white rounded-xl shadow-lg overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`flex-shrink-0 flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 sm:py-3 w-1/5 min-w-[80px] justify-center text-xs sm:text-sm font-medium transition 
              ${activeTab === tab.name ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"}`}
          >
            <tab.icon className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="truncate">{tab.name}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 sm:mt-6">{renderContent()}</div>
    </div>
  )

}
