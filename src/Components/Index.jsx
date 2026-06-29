import React, { useState } from "react";
import styles from "./Index.module.css";
import { useNavigate } from "react-router-dom";

export default function Index() {
  const navigate = useNavigate();
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

  const toggleTheme = () => {
    const newTheme = dark ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);

    localStorage.setItem("theme", newTheme);

    setDark(!dark);
  };

  const handleGetStarted = () => {
    navigate("/auth");
  };

  return (
    <div className={styles.page}>
      {/* Theme toggle */}
      <button className={styles.toggle} onClick={toggleTheme}>
        {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.logo}>✈️ travelGo</div>

        <h1 className={styles.title}>
          Plan trips with <span className={styles.highlight}>AI precision</span>
        </h1>

        <p className={styles.subtitle}>
          Your AI-powered travel companion for effortless trip planning.
        </p>

        <button className={styles.cta} onClick={handleGetStarted}>
          Get Started
        </button>
      </div>

      {/* Features */}
      <div className={styles.features}>
        <div className={styles.card}>🧠 AI Trip Planner</div>

        <div className={styles.card}>📍 Smart Recommendations</div>

        <div className={styles.card}>💰 Budget Optimizer</div>
      </div>
    </div>
  );
}
