import { NavLink } from "react-router-dom";

export default function Navbar({ unit, onToggleUnit, theme, onToggleTheme }) {
  return (
    <nav className="navbar" aria-label="Main Navigation">
      <NavLink to="/" className="nav-brand">
        ⛅ AtmosPulse
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>

      <div className="nav-controls">
        <button
          type="button"
          className="btn-toggle"
          onClick={onToggleUnit}
          aria-label="Toggle Temperature Unit"
        >
          Unit: °{unit}
        </button>
        <button
          type="button"
          className="btn-toggle"
          onClick={onToggleTheme}
          aria-label="Toggle Color Theme"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
    </nav>
  );
}