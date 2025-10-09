import { useState } from "react";
import { Search, MapPin, Users, Calendar } from "lucide-react"; // make sure you install: npm install lucide-react

export default function SearchForm() {
  const [formData, setFormData] = useState({
    origin: "Alamata",
    destination: "Addis Ababa",
    checkIn: new Date().toISOString().split("T")[0],
    checkOut: "",
    travelers: 2,
  });
  function handleSubmit(){
    console.log(formData);
  }
 


  return (
    <>
      <h1 className="text-xl font-bold mb-4 mt-5 p-2 ml-4 text-gray-800 text-left">
        Search for available flights now!!!
      </h1>

      <div className="p-6 mb-6 shadow-xl border border-gray-200 rounded-xl">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-6 gap-4">
      <div className="md:col-span-1">
          <label htmlFor="origin">From</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              id="origin"
              value={formData.origin}
              onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
              className="pl-10 bg-gray-100 rounded w-full p-2 focus:border-blue-500 focus:ring-4 focus:ring-blue-400 outline-none"
              placeholder="Origin"    
            />
          </div>
        </div>

        <div className="md:col-span-1">
          <label htmlFor="destination">To</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              id="destination"
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
              className="pl-10 bg-gray-100 rounded w-full p-2 focus:border-blue-500 focus:ring-4 focus:ring-blue-400 outline-none"
              placeholder="Destination"
            />
          </div>
        </div>



        <div className="md:col-span-1">
          <label htmlFor="checkIn">Check-in</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              id="checkIn"
              type="date"
              value={formData.checkIn}
              onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
              className="pl-10 bg-gray-100 rounded w-full p-2 focus:border-blue-500 focus:ring-4 focus:ring-blue-400 outline-none"
            />
          </div>
        </div>

        <div className="md:col-span-1">
          <label htmlFor="checkOut">Check-out</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              id="checkOut"
              type="date"
              value={formData.checkOut}
              onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
              className="pl-10 bg-gray-100 rounded w-full p-2 focus:border-blue-500 focus:ring-4 focus:ring-blue-400 outline-none"
            />
          </div>
        </div>


        <div className="md:col-span-1">
          <label htmlFor="travelers">Travelers</label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              id="travelers"
              type="number"
              min="1"
              value={formData.travelers}
              onChange={(e) => setFormData({ ...formData, travelers: parseInt(e.target.value) || 1 })}
              className="pl-10 bg-gray-100 rounded w-full p-2 focus:border-blue-500 focus:ring-4 focus:ring-blue-400 outline-none"
            />
          </div>
        </div>

        <button
          className="flex items-center gap-2 bg-gray-600 text-white px-4 py-4 my-6 h-10 rounded-lg hover:bg-blue-950 transition"
        >
          <Search className="w-4 h-4" />
          Search
        </button>
      </form>
      </div>

    </>
  );
}
