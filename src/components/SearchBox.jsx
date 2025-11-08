import React, { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";

export default function SearchBox() {
  const { city, setCity, fetchWeather } = useContext(WeatherContext);

  const handleSearch = () => {
    if (city.trim() !== "") fetchWeather(city);
  };

  return (
    <div className="flex justify-center mt-6">
      <input
        type="text"
        placeholder="Enter city..."
        className="border border-gray-300 rounded-lg px-4 py-2 w-60"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button
        onClick={handleSearch}
        className="ml-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Search
      </button>
    </div>
  );
}
