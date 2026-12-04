import { useState, useEffect } from "react";
import WeatherCard from "../components/WeatherCard";

const CITIES = [
  { id: "kathmandu", name: "Kathmandu", country: "Nepal", lat: 27.7172, lon: 85.324 },
  { id: "tokyo", name: "Tokyo", country: "Japan", lat: 35.6762, lon: 139.6503 },
  { id: "london", name: "London", country: "United Kingdom", lat: 51.5072, lon: -0.1276 },
  { id: "newyork", name: "New York", country: "United States", lat: 40.7128, lon: -74.006 },
  { id: "sydney", name: "Sydney", country: "Australia", lat: -33.8688, lon: 151.2093 },
  { id: "paris", name: "Paris", country: "France", lat: 48.8566, lon: 2.3522 },
];

function decodeWeatherCode(code) {
  if (code === 0) return "Clear Sky ☀️";
  if ([1, 2, 3].includes(code)) return "Partly Cloudy ⛅";
  if ([45, 48].includes(code)) return "Foggy 🌫️";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "Rain Showers 🌧️";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "Snowfall ❄️";
  if ([95, 96, 99].includes(code)) return "Thunderstorm ⛈️";
  return "Cloudy ☁️";
}

export default function Home({ unit }) {
  const [selectedCityId, setSelectedCityId] = useState(CITIES[0].id);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const activeCity = CITIES.find((c) => c.id === selectedCityId) || CITIES[0];

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWeather() {
      setLoading(true);
      setError(null);
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${activeCity.lat}&longitude=${activeCity.lon}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=auto`;
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        setWeatherData({
          temperature: data.current.temperature_2m,
          humidity: data.current.relative_humidity_2m,
          condition: decodeWeatherCode(data.current.weather_code),
          time: new Date(data.current.time).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Failed to fetch live weather data. Please check your connection.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
    return () => controller.abort();
  }, [activeCity]);

  return (
    <section className="card">
      <div className="controls-header">
        <div>
          <h1>Global Weather Dashboard</h1>
          <p style={{ color: "var(--text-secondary)" }}>
            Select a metropolitan hub to inspect real-time meteorological telemetry.
          </p>
        </div>

        <div className="select-group">
          <label htmlFor="city-selector">Select Global City</label>
          <select
            id="city-selector"
            value={selectedCityId}
            onChange={(e) => setSelectedCityId(e.target.value)}
          >
            {CITIES.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}, {city.country}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && <p>Fetching live atmospheric data...</p>}
      {error && <p style={{ color: "#ef4444" }}>{error}</p>}
      {!loading && !error && (
        <WeatherCard city={activeCity} weather={weatherData} unit={unit} />
      )}
    </section>
  );
}