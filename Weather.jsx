import React, { useState } from 'react';
import axios from 'axios';
import WeatherCard from './WeatherCard';
import './Weather.css';

const cities = {
  Singapore: { lat: 1.3521, lon: 103.8198 },
  Delhi: { lat: 28.6139, lon: 77.2090 },
  Tokyo: { lat: 35.6762, lon: 139.6503 },
  London: { lat: 51.5074, lon: -0.1278 },
};

const Weather = () => {
  const [city, setCity] = useState('Singapore');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    setLoading(true);
    try {
      const { lat, lon } = cities[city];
      const res = await axios.get('https://api.open-meteo.com/v1/forecast', {
        params: {
          latitude: lat,
          longitude: lon,
          current_weather: true,
        },
      });
      setWeather(res.data.current_weather);
    } catch (err) {
      alert('Failed to fetch weather data.');
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>🌍 Live Weather</h1>
      <div className="form">
        <select value={city} onChange={(e) => setCity(e.target.value)}>
          {Object.keys(cities).map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button onClick={getWeather}>
          {loading ? 'Loading...' : 'Get Weather'}
        </button>
      </div>

      {weather && (
        <WeatherCard city={city} weather={weather} />
      )}
    </div>
  );
};

export default Weather;
