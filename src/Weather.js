// src/Weather.js
import React, { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [air, setAir] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city) return;

    try {
      setError("");
      setWeather(null);
      setAir(null);

      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_URL}/weather?city=${city}`
      );
      

      if (!response.ok) throw new Error("도시를 찾을 수 없습니다.");
      const data = await response.json();

      setWeather(data.weather);
      setAir(data.air);

    } catch (err) {
      setError(err.message);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>날씨 조회</h1>
      <input
        type="text"
        placeholder="도시 입력"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyPress={handleKeyPress}
        style={{ padding: "10px", fontSize: "16px" }}
      />
      <button
        onClick={fetchWeather}
        style={{ padding: "10px 20px", marginLeft: "10px", fontSize: "16px" }}
      >
        조회
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div style={{ marginTop: "20px" }}>
          <h2>{weather.name}</h2>
          <img src={weather.icon} alt={weather.description} />
          <p>{weather.temp} °C</p>
          <p>{weather.description}</p>

          {air && (
            <div>
              <h3>미세먼지</h3>
              <p>PM10: {air.pm10} µg/m³</p>
              <p>PM2.5: {air.pm25} µg/m³</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Weather;