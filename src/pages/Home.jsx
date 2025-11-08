import React from "react";
import SearchBox from "../components/SearchBox";
import WeatherCard from "../components/WeatherCard";
import MoodTracker from "../components/MoodTracker";
import MoodTimeline from "../components/MoodTimeline";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-indigo-300">
      <h1 className="text-4xl font-bold text-center text-white pt-6">
        🌤️ Weather Journal
      </h1>
      <SearchBox />
      <WeatherCard />
      <MoodTracker />
      <MoodTimeline />
    </div>
  );
}
