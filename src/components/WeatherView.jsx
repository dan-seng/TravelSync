import { useEffect, useState } from "react";
import { Search, Wind, Droplets } from "lucide-react";
import { Sun, Cloud, CloudRain, CloudSun, CloudLightning } from "lucide-react";
import Loading from "./Loading";


export default function WeatherDashboard() {
  const [search, setSearch] = useState("Addis Ababa");
  const [city, setCity] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const getIcon = (main) => {
    switch (main) {
      case "Clear":
        return <Sun className="text-yellow-500" />;
      case "Clouds":
        return <Cloud className="text-gray-400" />;
      case "Rain":
        return <CloudRain className="text-blue-500" />;
      case "Drizzle":
        return <CloudSun className="text-cyan-400" />;
      case "Thunderstorm":
        return <CloudLightning className="text-purple-500" />;
      default:
        return <Cloud className="text-gray-400" />;
    }
  };

  const fetchWeather = async (query) => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${query}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      if (data.cod !== "200") {
        alert("City not found!");
        setLoading(false);
        return;
      }

      const daily = data.list.filter((_, idx) => idx % 8 === 0);
      setCity(data.city);
      setForecast(daily);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(search);
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-900 text-white rounded-2xl shadow-lg">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="w-full sm:w-auto">
          <h2 className="text-2xl sm:text-3xl font-bold truncate">
            {city ? city.name : "Loading..."}
          </h2>
          <p className="text-gray-400 text-sm">{city ? city.country : ""}</p>
        </div>

        <div className="w-full sm:w-auto flex items-center bg-gray-800 px-3 py-2 rounded-lg">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && fetchWeather(search)}
            placeholder="Search city..."
            className="w-full bg-transparent outline-none text-white placeholder-gray-400"
          />
          <button 
            onClick={() => fetchWeather(search)}
            className="ml-2 p-1 text-gray-400 hover:text-white focus:outline-none"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>
        </div>
      </div>

      {loading ? (
        <Loading />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {forecast.map((day, index) => {
            const date = new Date(day.dt * 1000);
            const weekday = date.toLocaleDateString("en-US", {
              weekday: "long",
            });
            const main = day.weather[0].main;
            const tempMax = day.main.temp_max.toFixed(0);
            const tempMin = day.main.temp_min.toFixed(0);
            const humidity = day.main.humidity;
            const wind = day.wind.speed.toFixed(0);

            return (
              <div
                key={index}
                className="bg-gray-800 rounded-xl p-4 flex flex-col items-center hover:bg-gray-700 transition"
              >
                <p className="text-lg font-semibold mb-2">{weekday}</p>
                {getIcon(main)}
                <p className="mt-2 text-sm text-gray-300">
                  {tempMax}° / {tempMin}°
                </p>
                <div className="flex items-center text-sm mt-2 text-gray-400">
                  <Droplets className="w-4 h-4 mr-1" /> {humidity}%
                </div>
                <div className="flex items-center text-sm text-gray-400">
                  <Wind className="w-4 h-4 mr-1" /> {wind} km/h
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
