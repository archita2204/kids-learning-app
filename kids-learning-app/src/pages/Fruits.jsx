import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import fruitsData from "../data/fruitsData";
import "./Alphabets.css"; // reuse same style

function Fruits() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [voices, setVoices] = useState([]);

  const current = fruitsData[currentIndex];

  // Load voices
  useEffect(() => {
    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  // Speak function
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

  const nextFruit = () => {
    setCurrentIndex((prev) => (prev + 1) % fruitsData.length);
  };

  const prevFruit = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? fruitsData.length - 1 : prev - 1
    );
  };

  return (
    <div className="alphabet-page fruits-theme">

      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      <button className="nav-btn left" onClick={prevFruit}>
        ←
      </button>

      <div className="content">
        <h1 onClick={() => speak(current.name)}>
          {current.name}
        </h1>

        <img src={current.image} alt={current.name} />
      </div>

      <button className="nav-btn right" onClick={nextFruit}>
        →
      </button>

      <div className="bottom-bar">
        {fruitsData.map((item, index) => (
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

export default Fruits;