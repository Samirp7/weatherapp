export default function About() {
  return (
    <section className="card">
      <h1>About AtmosPulse</h1>
      <p style={{ marginTop: "0.75rem", color: "var(--text-secondary)" }}>
        AtmosPulse is a responsive, client-side Single-Page Application (SPA) engineered to
        demonstrate modern React architecture, asynchronous REST API integration, and persistent
        browser state management.
      </p>

      <h2 style={{ marginTop: "1.5rem", fontSize: "1.2rem" }}>Application Build Stack</h2>
      <ul className="stack-list">
        <li>
          <strong>React & Vite:</strong> Component-based UI rendering with fast Hot Module
          Replacement (HMR).
        </li>
        <li>
          <strong>React Router DOM:</strong> Client-side routing across Home, About, and Contact
          views without full-page browser reloads.
        </li>
        <li>
          <strong>Open-Meteo REST API:</strong> Real-time meteorological data delivery using the
          native Fetch API and <code>AbortController</code> cleanup inside <code>useEffect</code>.
        </li>
        <li>
          <strong>Web Storage API (Local Storage):</strong> Synchronizes temperature unit (°C/°F)
          and color theme (Light/Dark) across sessions.
        </li>
        <li>
          <strong>CSS Custom Properties & Grid:</strong> Fluid, mobile-first layout architecture.
        </li>
      </ul>
    </section>
  );
}