import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "4b900e48461f269f2586a2fa2594e6ab";

  const fetchWeather = async () => {
    // ❌ Empty input
    if (city.trim() === "") {
      alert("Please enter a city name!");
      return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const res = await fetch(url);
    const data = await res.json();

    // ❌ Invalid city
    if (data.cod === "404") {
      alert("City not found! Please enter a valid city.");
      setWeather(null);
      return;
    }

    // ✅ Success
    setWeather(data);
  };

  return (
    <div className="app">
      <div className="card">
        <h1>🌦️ Weather App</h1>

        <div className="search">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={fetchWeather}>Search</button>
        </div>

        {weather && weather.main && (
          <div className="weather-info">
            <h2>{weather.name}</h2>
            <h3>{weather.main.temp}°C</h3>
            <p>{weather.weather[0].main}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;