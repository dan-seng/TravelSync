import { useEffect, useState } from "react";

export default function Profile() {
  const [status, setStatus] = useState(() => localStorage.getItem("status") || "");

  // Save status to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("status", status);
  }, [status]);

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white rounded-2xl shadow-lg p-6 backdrop-blur-sm bg-opacity-80">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">My Profile</h1>
      <p className="text-gray-500 mb-6">
        Welcome back! This section is still under development.  
        For now, you can update and save your current mood or status below.
      </p>

      <div className="flex flex-col space-y-4">
        <label className="text-gray-700 font-semibold">Your Status:</label>
        <input
          type="text"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          placeholder="e.g., Exploring new destinations 🌍"
          className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <p className="text-sm text-gray-400">💾 Saved automatically to your browser’s local storage.</p>
      </div>
    </div>
  );
}
