import { createContext, useState, useEffect } from "react";

export const WeatherContext = createContext();

export default function WeatherProvider({ children }) {
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("weatherEntries");
    return saved ? JSON.parse(saved) : [];
  });

  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");
  const [mood, setMood] = useState("");

  useEffect(() => {
    localStorage.setItem("weatherEntries", JSON.stringify(entries));
  }, [entries]);

  const fetchWeather = async (cityName) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=fad668cc966f334a82b96ca81dec3654&units=metric`
      );
      const data = await res.json();
      if (data.cod === 200) setWeather(data);
      else setWeather(null);
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  const addEntry = () => {
    if (!weather || !mood) return;
    const newEntry = {
      id: Date.now(),
      city: weather.name,
      temp: weather.main.temp,
      condition: weather.weather[0].main,
      mood,
      date: new Date().toLocaleString(),
    };
    setEntries([newEntry, ...entries]);
    setCity("");
    setMood("");
  };

  const deleteEntry = (id) => {
    const updated = entries.filter((entry) => entry.id !== id);
    setEntries(updated);
  };

  return (
    <WeatherContext.Provider
      value={{
        city,
        setCity,
        weather,
        mood,
        setMood,
        entries,
        fetchWeather,
        addEntry,
        deleteEntry
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
}
