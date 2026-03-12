import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import numbersData from "../data/numbersData";
import "../pages/Alphabets.css"; // reuse same CSS

function Numbers() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [voices, setVoices] = useState([]);

  const current = numbersData[currentIndex];

  // Load Voices
  useEffect(() => {
    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  // Child Voice Speak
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

  // Auto Speak
  useEffect(() => {
    speak(`${current.number} - ${current.word}`);
  }, [currentIndex, voices]);

  const nextNumber = () => {
    setCurrentIndex((prev) => (prev + 1) % numbersData.length);
  };

  const prevNumber = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? numbersData.length - 1 : prev - 1
    );
  };

  return (
    <div className="alphabet-page">

      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      <button className="nav-btn left" onClick={prevNumber}>
        ←
      </button>

      <div className="content">
        <h1 onClick={() => speak(`${current.number} - ${current.word}`)}>
          {current.number} - {current.word}
        </h1>

        <img src={current.image} alt={current.word} />
      </div>

      <button className="nav-btn right" onClick={nextNumber}>
        →
      </button>

      <div className="bottom-bar">
        {numbersData.map((item, index) => (
          <span
            key={index}
            className={index === currentIndex ? "active-letter" : ""}
            onClick={() => setCurrentIndex(index)}
          >
            {item.number}
          </span>
        ))}
      </div>

    </div>
  );
}

export default Numbers;
