import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const API_KEY = "66df8f8a4f7fd0eba20c9470dd952b62";

  const getWeather = async () => {
    if (!city) return;

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (data.cod === "404") {
        setError("City not found ❌");
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch {
      setError("Something went wrong ⚠️");
      setWeather(null);
    }
  };

  const getLocationWeather = () => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();
      setWeather(data);
      setError("");
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: darkMode
          ? "linear-gradient(135deg, #0f172a, #1e293b)"
          : "linear-gradient(135deg, #667eea, #764ba2)",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      {/* Dark Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          padding: "8px 14px",
          borderRadius: "20px",
          border: "none",
          cursor: "pointer",
          background: "#ffffff30",
          color: "#fff",
          backdropFilter: "blur(5px)",
        }}
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      {/* Glass Card */}
      <div
        style={{
          width: "350px",
          padding: "30px",
          borderRadius: "20px",
          backdropFilter: "blur(15px)",
          background: "rgba(255,255,255,0.15)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <h1 style={{ marginBottom: "10px", fontSize: "28px" }}>
          🌦 Weather Now
        </h1>
        <p style={{ fontSize: "14px", opacity: 0.8 }}>
          Get real-time weather updates instantly
        </p>

        {/* Input */}
        <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
  
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") getWeather();
            }}
            style={{
              width: "92%",
              padding: "14px",
              borderRadius: "12px",
              border: "none",
              outline: "none",
              fontSize: "15px",
              background: "rgba(255,255,255,0.9)",
              color: "#333",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}
          />

          <button
            onClick={getWeather}
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: "12px",
              border: "none",
              background: "#ffffff",
              color: "#333",
              fontWeight: "600",
              fontSize: "15px",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
            }}
          >
             🔍 Search Weather
          </button>

          <button
            onClick={getLocationWeather}
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: "12px",
              border: "none",
              background: "rgba(255,255,255,0.2)",
              color: "#fff",
              fontSize: "14px",
              cursor: "pointer",
              backdropFilter: "blur(5px)"
            }}
          >
            📍 Use Current Location
          </button>

        </div>

        {/* Error */}
        {error && <p style={{ color: "#ffb3b3" }}>{error}</p>}

        {/* Weather Result */}
        {weather && weather.main && (
          <div style={{ marginTop: "25px" }}>
            <h2 style={{ marginBottom: "5px" }}>{weather.name}</h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
            />

            <h1 style={{ fontSize: "40px", margin: "5px 0" }}>
              {weather.main.temp}°C
            </h1>

            <p style={{ textTransform: "capitalize", marginBottom: "10px" }}>
              {weather.weather[0].description}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "14px",
              }}
            >
              <p>💧 {weather.main.humidity}%</p>
              <p>🌬 {weather.wind.speed} m/s</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;