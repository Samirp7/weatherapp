export default function WeatherCard({ city, weather, unit }) {
  if (!weather) return null;

  const displayTemp =
    unit === "C"
      ? `${weather.temperature.toFixed(1)} °C`
      : `${((weather.temperature * 9) / 5 + 32).toFixed(1)} °F`;

  return (
    <div>
      <h2>
        Current Weather in {city.name}, {city.country}
      </h2>
      <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
        Coordinates: {city.lat}°, {city.lon}° • Last Updated: {weather.time}
      </p>

      <div className="weather-grid">
        <div className="metric-box">
          <div className="metric-label">Temperature</div>
          <div className="metric-value">{displayTemp}</div>
        </div>

        <div className="metric-box">
          <div className="metric-label">Humidity</div>
          <div className="metric-value">{weather.humidity}%</div>
        </div>

        <div className="metric-box">
          <div className="metric-label">Conditions</div>
          <div className="metric-value" style={{ fontSize: "1.35rem" }}>
            {weather.condition}
          </div>
        </div>
      </div>
    </div>
  );
}