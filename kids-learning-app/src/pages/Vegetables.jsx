import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import vegetablesData from "../data/vegetablesData";
import "./Alphabets.css";

function Vegetables() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [voices, setVoices] = useState([]);

  const current = vegetablesData[currentIndex];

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

    const childVoice = voices.find(
      (voice) =>
        voice.name.toLowerCase().includes("female") ||
        voice.name.toLowerCase().includes("zira") ||
        voice.name.toLowerCase().includes("samantha") ||
        voice.name.toLowerCase().includes("google us english")
    );

    if (childVoice) speech.voice = childVoice;

    speech.rate = 0.65;
    speech.pitch = 1.7;
    speech.volume = 1;

    synth.cancel();
    synth.speak(speech);
  };

  useEffect(() => {
    speak(current.name);
  }, [currentIndex, voices]);

  const nextItem = () => {
    setCurrentIndex((prev) => (prev + 1) % vegetablesData.length);
  };

  const prevItem = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? vegetablesData.length - 1 : prev - 1
    );
  };

  return (
    <div className="alphabet-page vegetables-theme">

      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      <button className="nav-btn left" onClick={prevItem}>
        ←
      </button>

      <div className="content">
        <h1 onClick={() => speak(current.name)}>
          {current.name}
        </h1>

        <img src={current.image} alt={current.name} />
      </div>

      <button className="nav-btn right" onClick={nextItem}>
        →
      </button>

      <div className="bottom-bar">
        {vegetablesData.map((item, index) => (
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

export default Vegetables;