# AtmosPulse — Multi-Page React Weather Dashboard

AtmosPulse is a responsive, client-side Single-Page Application (SPA) built with React and React Router. It delivers real-time global weather metrics, client-side routing, accessible forms, and persistent user preferences via Local Storage.

## Features
- **Multi-Page Client-Side Routing:** Seamless navigation across `/` (Home), `/about` (About), and `/contact` (Contact) using `react-router-dom` without full-page refreshes.
- **Live Meteorological Engine:** Fetches real-time temperature, relative humidity, and WMO weather conditions on mount and whenever a new global city is chosen from the controlled `<select>` menu.
- **Persistent User Settings:** Saves Temperature Unit (`°C` / `°F`) and Color Theme (`Light` / `Dark`) to `localStorage` so settings survive browser refreshes and restarts.
- **Accessible Contact Form:** Uses explicit `<label htmlFor="...">` and `id` pairings for screen-reader compliance.

## Third-Party REST API Choice
This project integrates the **Open-Meteo Forecast API** (`https://api.open-meteo.com/v1/forecast`).
- **Why Open-Meteo:** Unlike legacy APIs that require API keys or paid tiers, Open-Meteo provides open-access, high-resolution global weather telemetry over HTTPS with zero authentication overhead.
- **Environment Variables / API Keys:** **None required.** The application runs immediately out of the box after cloning.

## Local Setup Commands
1. **Clone the repository:**
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/weather-dashboard.git
   cd weather-dashboard