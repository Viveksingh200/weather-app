import React, { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";

export default function MoodTracker() {
  const { mood, setMood, addEntry, weather } = useContext(WeatherContext);

  if (!weather) return null;

  const emojis = ["😊", "😐", "😢", "😴", "😡"];

  return (
    <div className="text-center mt-6">
      <p className="font-semibold text-gray-700">How do you feel today?</p>
      <div className="flex justify-center gap-3 text-3xl mt-3">
        {emojis.map((emoji) => (
          <button
            key={emoji}
            onClick={() => setMood(emoji)}
            className={`transition-transform ${
              mood === emoji ? "scale-125" : "opacity-70"
            }`}
          >
            {emoji}
          </button>
        ))}
      </div>

      <button
        onClick={addEntry}
        className="mt-4 bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600 transition"
      >
        Save Entry
      </button>
    </div>
  );
}
