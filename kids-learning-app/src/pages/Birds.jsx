import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import birdsData from "../data/birdsData";
import "./Birds.css";

function Birds() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [voices, setVoices] = useState([]);

  const current = birdsData[currentIndex];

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
    speech.pitch = 1.6;

    synth.cancel();
    synth.speak(speech);
  };

  useEffect(() => {
    speak(current.name);
  }, [currentIndex, voices]);

  const nextBird = () => {
    setCurrentIndex((prev) => (prev + 1) % birdsData.length);
  };

  const prevBird = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? birdsData.length - 1 : prev - 1
    );
  };

  return (
    <div className="birds-page">
     <div className="cloud cloud1"></div>
<div className="cloud cloud2"></div>

      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      <button className="nav-btn left" onClick={prevBird}>
        ←
      </button>

      <div className="content">
        <h1 onClick={() => speak(current.name)}>
          {current.name}
        </h1>

        <img src={current.image} alt={current.name} />
      </div>

      <button className="nav-btn right" onClick={nextBird}>
        →
      </button>

      <div className="bottom-bar">
        {birdsData.map((item, index) => (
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

export default Birds;