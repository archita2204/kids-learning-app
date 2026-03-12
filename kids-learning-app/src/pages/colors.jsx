import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import colorsData from "../data/colorsData";
import "./colors.css";

function Colors() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  const current = colorsData[currentIndex];

  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = 0.7;
    speech.pitch = 1.5;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
  };

  useEffect(() => {
    speak(current.name);
  }, [currentIndex]);

  const nextColor = () => {
    setCurrentIndex((prev) => (prev + 1) % colorsData.length);
  };

  const prevColor = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? colorsData.length - 1 : prev - 1
    );
  };

  return (
    <div className="colors-page">

      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      <button className="nav-btn left" onClick={prevColor}>
        ←
      </button>

      <div className="content">
        <h1
  onClick={() => speak(current.name)}
  style={{ color: current.colorCode }}
>
  {current.name}
</h1>

        <div
          className="color-box"
          style={{ backgroundColor: current.colorCode }}
        ></div>
      </div>

      <button className="nav-btn right" onClick={nextColor}>
        →
      </button>

      <div className="bottom-bar">
        {colorsData.map((item, index) => (
          <span
            key={index}
            className={index === currentIndex ? "active-letter" : ""}
            onClick={() => setCurrentIndex(index)}
          >
            {item.name}
          </span>
        ))}
      </div>

    </div>
  );
}

export default Colors;