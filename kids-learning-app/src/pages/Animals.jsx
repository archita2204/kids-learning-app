import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import animalsData from "../data/animalsData";
import "./Animals.css";

function Animals() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [voices, setVoices] = useState([]);

  const current = animalsData[currentIndex];

  useEffect(() => {
    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  const speak = (text) => {
    const synth = window.speechSynthesis;
    const speech = new SpeechSynthesisUtterance(text);

    speech.rate = 0.7;
    speech.pitch = 1.5;

    synth.cancel();
    synth.speak(speech);
  };

  useEffect(() => {
    speak(current.name);
  }, [currentIndex, voices]);

  const nextAnimal = () => {
    setCurrentIndex((prev) => (prev + 1) % animalsData.length);
  };

  const prevAnimal = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? animalsData.length - 1 : prev - 1
    );
  };

  return (
    <div className="animals-page">

      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      <button className="nav-btn left" onClick={prevAnimal}>
        ←
      </button>

      <div className="content">
        <h1 onClick={() => speak(current.name)}>
          {current.name}
        </h1>

        <img src={current.image} alt={current.name} />
      </div>

      <button className="nav-btn right" onClick={nextAnimal}>
        →
      </button>

      <div className="bottom-bar">
        {animalsData.map((item, index) => (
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

export default Animals;