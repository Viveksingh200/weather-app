import React from "react";
import Home from "./pages/Home";
import WeatherProvider from "./context/WeatherContext";

export default function App() {
  return (
    <WeatherProvider>
      <Home />
    </WeatherProvider>
  );
}
