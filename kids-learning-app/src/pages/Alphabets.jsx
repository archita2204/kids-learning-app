import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import alphabetData from "../data/alphabetData";
import "./Alphabets.css";

function Alphabets() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [voices, setVoices] = useState([]);

  const current = alphabetData[currentIndex];

  // 🔊 Load Voices Properly
  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  // 👶 Child-like Speak Function
  const speak = (text) => {
    const synth = window.speechSynthesis;
    const speech = new SpeechSynthesisUtterance(text);

    // Try to select soft / female voice
    const childVoice = voices.find(
      (voice) =>
        voice.name.toLowerCase().includes("female") ||
        voice.name.toLowerCase().includes("zira") ||
        voice.name.toLowerCase().includes("samantha") ||
        voice.name.toLowerCase().includes("google us english")
    );

    if (childVoice) {
      speech.voice = childVoice;
    }

    speech.rate = 0.65;   // slower
    speech.pitch = 1.7;   // higher pitch for child effect
    speech.volume = 1;

    synth.cancel();
    synth.speak(speech);
  };

  // 🔥 Auto speak when letter changes
  useEffect(() => {
    speak(`${current.letter} for ${current.word}`);
  }, [currentIndex, voices]);

  // ➡ Next Letter
  const nextLetter = () => {
    setCurrentIndex((prev) => (prev + 1) % alphabetData.length);
  };

  // ⬅ Previous Letter
  const prevLetter = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? alphabetData.length - 1 : prev - 1
    );
  };

  // 🔡 Bottom Letter Click
  const handleLetterClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="alphabet-page">

      {/* 🔙 Back Button */}
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      {/* ⬅ Left Arrow */}
      <button className="nav-btn left" onClick={prevLetter}>
        ←
      </button>

      {/* 🎓 Main Content */}
      <div className="content">
        <h1 onClick={() => speak(`${current.letter} for ${current.word}`)}>
          {current.letter} for {current.word}
        </h1>

        <img src={current.image} alt={current.word} />
      </div>

      {/* ➡ Right Arrow */}
      <button className="nav-btn right" onClick={nextLetter}>
        →
      </button>

      {/* 🔡 Bottom Alphabet Bar */}
      <div className="bottom-bar">
        {alphabetData.map((item, index) => (
          <span
            key={index}
            className={index === currentIndex ? "active-letter" : ""}
            onClick={() => handleLetterClick(index)}
          >
            {item.letter}
          </span>
        ))}
      </div>

    </div>
  );
}

export default Alphabets;