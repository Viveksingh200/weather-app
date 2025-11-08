import React, { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";

export default function WeatherCard() {
  const { weather } = useContext(WeatherContext);

  if (!weather) return null;

  return (
    <div className="bg-white shadow-md rounded-xl p-6 w-80 mx-auto mt-6 text-center">
      <h2 className="text-2xl font-bold">{weather.name}</h2>
      <p className="text-gray-700 text-lg">{weather.main.temp}°C</p>
      <p className="text-gray-500">{weather.weather[0].main}</p>
    </div>
  );
}
