import { useState } from "react";
import "./Weather.css"
const API_KEY = "2d6f74acbcd1189b33efc9db73ab739f"; 

export default function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setData(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&units=metric&appid=${API_KEY}`;
      
      const res = await fetch(url);
      
      if (!res.ok) {
        if (res.status === 404) throw new Error("City not found");
        if (res.status === 401) throw new Error("Invalid API key");
        throw new Error("Failed to fetch weather");
      }
      
      const json = await res.json();
      setData(json);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather();
  };

  return (
    <div className="weather-page">
      <div className="weather-card">
        <h2 className="title">Weather App</h2>
        <p className="subtitle">Enter a city to get real-time updates</p>

        {/* Search Form */}
        <form onSubmit={handleSubmit} className="search-form">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Hyderabad"
            className="search-input"
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>

        {/* Status Messages */}
        {loading && <div className="loader"></div>}
        
        {error && <p className="error-msg">{error}</p>}

        {/* Result Display */}
        {data && !loading && (
          <div className="results animate-fade-in">
            <div className="location">
              <h3>{data.name}, {data.sys.country}</h3>
              <span>{data.weather[0].description}</span>
            </div>

            <div className="temp-section">
              <img
                src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`}
                alt="weather icon"
              />
              <div className="temp-val">
                <h1>{Math.round(data.main.temp)}°C</h1>
                <p>Feels like {Math.round(data.main.feels_like)}°C</p>
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-box">
                <small>HUMIDITY</small>
                <p>{data.main.humidity}%</p>
              </div>
              <div className="stat-box">
                <small>WIND</small>
                <p>{data.wind.speed} m/s</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}