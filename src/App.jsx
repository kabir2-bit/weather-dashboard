import { useState } from "react";
import WeatherCard from "./components/WeatherCard";
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
function App() {
  const [city, setCity] = useState("");
  const [searchedCity, setSearchedCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const handleSearch = async () => {
    if (!city.trim()) return;
    setLoading(true);
  setSearchedCity(city);

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );

  const data = await response.json();
  if (data.cod === "404") {
  alert("City not found!");
  return;
}
  setWeather(data);
  setCity("");
  setLoading(false);

  console.log(data);
};


  return (
    <div className="min-h-screen bg-sky-900 text-white">

      {/* Header */}
      <header className="text-center py-8">
        <h1 className="text-5xl font-bold">🌦️ Weather Dashboard</h1>
        <p className="mt-2 text-blue-200">
          Check the weather anywhere in the world
        </p>
      </header>
      {/* Search Box */}
<div className="flex justify-center mt-8">
  <input
    type="text"
    placeholder="Enter city name..."
    value={city}
    onChange={(e) => setCity(e.target.value)}
    onKeyDown={(e) => {
  if (e.key === "Enter") handleSearch();
}}
    className="w-80 px-4 py-3 rounded-l-lg text-black outline-none"
  />

  <button
  onClick={handleSearch}
  className="bg-blue-500 px-6 rounded-r-lg hover:bg-blue-600"
>
    Search
  </button>
</div>
{searchedCity && (
  <h2 className="text-center text-3xl mt-10 font-semibold">
    📍 {searchedCity}
  </h2>
)}
{loading && (
  <div className="flex justify-center mt-6">
    <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
  </div>
)}
<WeatherCard weather={weather} />
    </div>
  );
}

export default App;