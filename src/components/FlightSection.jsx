import React, { useState } from "react";
import Loading from "./Loading";

const fallbackAirports = [
  { city: "Addis Ababa", name: "Bole International Airport", iata: "ADD", country: "Ethiopia" },
  { city: "Nairobi", name: "Jomo Kenyatta International Airport", iata: "NBO", country: "Kenya" },
  { city: "Cairo", name: "Cairo International Airport", iata: "CAI", country: "Egypt" },
];

const formatDate = (date) => date.toISOString().split("T")[0];

export default function FlightSearchWithFallback() {
  const [originInput, setOriginInput] = useState("");
  const [destinationInput, setDestinationInput] = useState("");
  const [originSuggestions, setOriginSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const [selectedOrigin, setSelectedOrigin] = useState(null);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [daysFetched, setDaysFetched] = useState(3);

  const AMADEUS_API_KEY = import.meta.env.VITE_FLIGHT_API_KEY;
  const AMADEUS_API_SECRET = import.meta.env.VITE_FLIGHT_API_SECRET;
  const AMADEUS_AUTH_URL = "https://test.api.amadeus.com/v1/security/oauth2/token";
  const AMADEUS_LOCATION_URL = "https://test.api.amadeus.com/v1/reference-data/locations";
  const AMADEUS_FLIGHT_OFFERS_URL = "https://test.api.amadeus.com/v2/shopping/flight-offers";

  const [accessToken, setAccessToken] = useState(null);

  const getAccessToken = async () => {
    if (accessToken) return accessToken;
    try {
      const res = await fetch(AMADEUS_AUTH_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `grant_type=client_credentials&client_id=${AMADEUS_API_KEY}&client_secret=${AMADEUS_API_SECRET}`,
      });
      const data = await res.json();
      setAccessToken(data.access_token);
      return data.access_token;
    } catch (err) {
      console.error(err);
      setError("Failed to authenticate with Amadeus API");
    }
  };

  const fetchCitySuggestions = async (input, setter) => {
    if (!input) return setter([]);
    try {
      const token = await getAccessToken();
      const res = await fetch(
        `${AMADEUS_LOCATION_URL}?keyword=${input}&subType=AIRPORT`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await res.json();
      const fallbackMatches = fallbackAirports.filter(a =>
        a.city.toLowerCase().includes(input.toLowerCase())
      );
      setter([...(data.data || []), ...fallbackMatches]);
    } catch (err) {
      console.error(err);
      const fallbackMatches = fallbackAirports.filter(a =>
        a.city.toLowerCase().includes(input.toLowerCase())
      );
      setter(fallbackMatches);
    }
  };

  const fetchFlights = async (days) => {
    if (!selectedOrigin || !selectedDestination) return [];
    const token = await getAccessToken();
    const allFlights = [];

    for (let i = 0; i < days; i++) {
      const date = formatDate(new Date(Date.now() + i * 24 * 60 * 60 * 1000));
      const res = await fetch(
        `${AMADEUS_FLIGHT_OFFERS_URL}?originLocationCode=${selectedOrigin}&destinationLocationCode=${selectedDestination}&departureDate=${date}&adults=1`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await res.json();
      if (data.data) allFlights.push(...data.data);
    }

    return allFlights;
  };

  const searchFlights = async () => {
    setLoading(true);
    setError("");
    setFlights([]);
    setDaysFetched(3);

    try {
      const initialFlights = await fetchFlights(3);
      setFlights(initialFlights);
      if (initialFlights.length === 0) setError("No flights found for the next 3 days.");
    } catch (err) {
      console.error(err);
      setError("Failed to fetch flights");
    }

    setLoading(false);
  };

  const seeMoreFlights = async () => {
    setLoading(true);
    try {
      const moreFlights = await fetchFlights(4);
      setFlights(prev => [...prev, ...moreFlights]);
      setDaysFetched(7);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch additional flights");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-center">Flight Search</h2>

    <div className="flex flex-col sm:flex-row gap-4 mb-6 items-start">
  {/* Origin Input */}
  <div className="relative flex-1 min-w-0">
    <input
      type="text"
      placeholder="From"
      value={originInput}
      onChange={e => { 
        setOriginInput(e.target.value); 
        setSelectedOrigin(null); 
        fetchCitySuggestions(e.target.value, setOriginSuggestions); 
      }}
      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-950"
    />
    {originSuggestions.length > 0 && (
      <ul className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg mt-1 max-h-48 overflow-y-auto z-50">
        {originSuggestions.map(a => (
          <li
            key={a.iataCode || a.iata}
            onClick={() => { 
              setSelectedOrigin(a.iataCode || a.iata); 
              setOriginInput(a.name + ", " + a.city || a.address?.cityName); 
              setOriginSuggestions([]); 
            }}
            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
          >
            <div className="font-medium">{a.name} ({a.iataCode || a.iata})</div>
            <div className="text-gray-500 text-sm">{a.city || a.address?.cityName}</div>
          </li>
        ))}
      </ul>
    )}
  </div>

  {/* Destination Input */}
  <div className="relative flex-1 min-w-0">
    <input
      type="text"
      placeholder="To"
      value={destinationInput}
      onChange={e => { 
        setDestinationInput(e.target.value); 
        setSelectedDestination(null); 
        fetchCitySuggestions(e.target.value, setDestinationSuggestions); 
      }}
      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-950"
    />
    {destinationSuggestions.length > 0 && (
      <ul className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg mt-1 max-h-48 overflow-y-auto z-50">
        {destinationSuggestions.map(a => (
          <li
            key={a.iataCode || a.iata}
            onClick={() => { 
              setSelectedDestination(a.iataCode || a.iata); 
              setDestinationInput(a.name + ", " + a.city || a.address?.cityName); 
              setDestinationSuggestions([]); 
            }}
            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
          >
            <div className="font-medium">{a.name} ({a.iataCode || a.iata})</div>
            <div className="text-gray-500 text-sm">{a.city || a.address?.cityName}</div>
          </li>
        ))}
      </ul>
    )}
  </div>

  {/* Search Button */}
  <div className="flex-shrink-0 w-full sm:w-auto">
    <button
      onClick={searchFlights}
      disabled={loading}
      className={`w-full sm:w-auto px-8 py-3 rounded-lg text-white font-semibold text-lg transition-all ${
        loading ? "bg-blue-950 cursor-not-allowed" : "bg-blue-950 hover:bg-blue-900"
      }`}
    >
      {loading ? "Searching..." : "Search"}
    </button>
  </div>
</div>


      {loading && <Loading />}
      {error && <p className="text-red-500 mb-4">{error}</p>}

      {/* Flight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {flights.map((f, i) => {
          const segment = f.itineraries[0]?.segments[0];
          const departureTime = new Date(segment?.departure?.at);
          const arrivalTime = new Date(segment?.arrival?.at);
          const duration = (arrivalTime - departureTime) / (1000 * 60);
          const hours = Math.floor(duration / 60);
          const minutes = duration % 60;

          return (
            <div
              key={i}
              className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden transform transition-transform hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex justify-between items-center p-4 bg-gray-50 border-b border-gray-200">
                <div className="font-semibold text-lg">{segment?.carrierCode} {segment?.number}</div>
                <div className="bg-blue-950 text-white px-3 py-1 rounded-full font-semibold text-sm">
                  {f.price?.total} {f.price?.currency}
                </div>
              </div>

              <div className="p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-2xl font-bold">{departureTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                    <div className="text-gray-500 text-sm">{segment?.departure?.iataCode}</div>
                  </div>
                  <div className="text-center flex-1 px-2 relative">
                    <div className="h-px bg-gray-300 mt-6"></div>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 text-xs text-gray-500 bg-white px-2">
                      {hours}h {minutes > 0 ? `${minutes}m` : ''}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{arrivalTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                    <div className="text-gray-500 text-sm">{segment?.arrival?.iataCode}</div>
                  </div>
                </div>

                <div className="flex justify-between text-gray-500 text-sm border-t border-gray-100 pt-2">
                  <div>{departureTime.toLocaleDateString()}</div>
                  <div>•</div>
                  <div>{segment?.aircraft?.code || 'Standard'}</div>
                  <div>•</div>
                  <div>{segment?.numberOfStops || 'Non-stop'}</div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 border-t border-gray-200 text-right">
                <button
                  onClick={() => alert('Booking functionality coming soon!')}
                  className="px-4 py-2 bg-blue-950 text-white font-semibold cursor-pointer rounded-lg hover:bg-blue-950 transition-colors"
                >
                  Book Now
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* See More Button */}
      {daysFetched < 7 && flights.length > 0 && (
        <div className="text-center mt-6">
          <button
            onClick={seeMoreFlights}
            className="px-6 py-3 bg-blue-950 text-white font-semibold cursor-pointer rounded-lg hover:bg-blue-950 transition-colors"
          >
            {loading ? "Loading..." : "See More Flights"}
          </button>
        </div>
      )}
    </div>
  );
}
