function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <div className="bg-white text-black rounded-3xl shadow-2xl p-8 w-96 mx-auto mt-10 text-center hover:scale-105 transition duration-300">
      <h2 className="text-3xl font-bold">{weather.name}</h2>
      <img
  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
  alt="Weather Icon"
  className="mx-auto"
/>
<p className="text-5xl mt-2">
  🌡️ {weather.main.temp}°C
</p>
<p className="text-gray-600 mt-2">
  Feels like: {weather.main.feels_like}°C
</p>
<p className="text-xl mt-3 capitalize">
  {weather.weather[0].description}
</p>
<p className="mt-2">
  💧 Humidity: {weather.main.humidity}%
</p>
<p className="mt-2">
  💨 Wind: {weather.wind.speed} m/s
</p>
<p className="mt-2 text-gray-500 text-sm">
  Updated just now
</p>
    </div>
  );
}

export default WeatherCard;