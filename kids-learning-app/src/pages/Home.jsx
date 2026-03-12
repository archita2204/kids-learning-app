import React from "react";
import { useNavigate } from "react-router-dom";
import "../Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">

      <h1 className="home-title">Kids Learning App</h1>

      <div className="home-grid">
        <div className="home-card" onClick={() => navigate("/alphabets")}>
          🔤 Alphabets
        </div>

        <div className="home-card" onClick={() => navigate("/numbers")}>
          🔢 Numbers
        </div>

        <div className="home-card" onClick={() => navigate("/animals")}>
          🐶 Animals
        </div>

        <div className="home-card" onClick={() => navigate("/birds")}>
          🐦 Birds
        </div>

        <div className="home-card" onClick={() => navigate("/fruits")}>
          🍎 Fruits
        </div>

        <div className="home-card" onClick={() => navigate("/vegetables")}>
          🥕 Vegetables
        </div>

        <div className="home-card" onClick={() => navigate("/colors")}>
          🎨 Colors
        </div>

      </div>
    </div>
  );
}

export default Home;