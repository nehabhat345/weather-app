import React from 'react';
import './Weather.css';

const WeatherCard = ({ city, weather }) => {
  return (
    <div className="weather-card">
      <h2>{city}</h2>
      <p><strong>🌡 Temperature:</strong> {weather.temperature} °C</p>
      <p><strong>💨 Windspeed:</strong> {weather.windspeed} km/h</p>
      <p><strong>🌦 Weather Code:</strong> {weather.weathercode}</p>
      <p><strong>🕒 Time:</strong> {weather.time}</p>
    </div>
  );
};

export default WeatherCard;
