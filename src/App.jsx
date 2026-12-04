import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./App.css";

export default function App() {
  const [unit, setUnit] = useState(() => localStorage.getItem("weather_unit") || "C");
  const [theme, setTheme] = useState(() => localStorage.getItem("weather_theme") || "light");

  useEffect(() => {
    localStorage.setItem("weather_unit", unit);
  }, [unit]);

  useEffect(() => {
    localStorage.setItem("weather_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleUnit = () => setUnit((prev) => (prev === "C" ? "F" : "C"));
  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <BrowserRouter>
      <Navbar
        unit={unit}
        onToggleUnit={toggleUnit}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home unit={unit} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}