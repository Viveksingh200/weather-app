import React, { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";
import { FiTrash2 } from "react-icons/fi";

export default function MoodTimeline() {
  const { entries, deleteEntry } = useContext(WeatherContext);

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">🌦️ Your Journal</h2>
      {entries.length === 0 ? (
        <p className="text-center text-gray-500">No entries yet.</p>
      ) : (
        entries.map((e) => (
          <div
            key={e.id}
            className="bg-white shadow-md rounded-xl p-4 mb-4 flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">
                {e.city} — {e.temp}°C ({e.condition})
              </p>
              <p className="text-sm text-gray-500">{e.date}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{e.mood}</span>
              <button
                onClick={() => deleteEntry(e.id)}
                className="text-red-500 hover:text-red-700 transition"
                title="Delete entry"
              >
                <FiTrash2 size={20} />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
