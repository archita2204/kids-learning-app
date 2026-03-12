import { useState, useEffect } from "react";
import alphabetData from "./data/alphabetData";
import numbersData from "./data/numbersData";

export default function LearningPage({ mode }) {
  const [index, setIndex] = useState(0);

  // Select correct data
  const data = mode === "alphabet" ? alphabetData : numbersData;
  const current = data[index];

  // Reset index when mode changes
  useEffect(() => {
    setIndex(0);
  }, [mode]);

  // Auto play sound
  useEffect(() => {
    if (!current) return;
    const audio = new Audio(current.sound);
    audio.play();
  }, [index, mode]);

  return (
    <div className="container">
      <h1 className="title">
        {mode === "alphabet"
          ? "Alphabet Learning 🎨"
          : "Number Learning 🔢"}
      </h1>

      <div className="content">
        {/* LEFT SIDE */}
        <div className="left">
          <div className="text-block">
            {mode === "alphabet" ? (
              <>
                <div className="letter">{current?.letter}</div>
                <div className="for-text">for</div>
                <div className="word">{current?.word}</div>
              </>
            ) : (
              <div className="number">{current?.number}</div>
            )}
          </div>

          {/* PLAY BUTTON */}
          <button
            className="play-btn"
            onClick={() => new Audio(current.sound).play()}
          >
            🔊 Play Sound
          </button>

          {/* NAVIGATION */}
          <div className="navigation">
            <button
              className="nav-btn"
              onClick={() => setIndex(index - 1)}
              disabled={index === 0}
            >
              ← Prev
            </button>

            <button
              className="nav-btn"
              onClick={() => setIndex(index + 1)}
              disabled={index === data.length - 1}
            >
              Next →
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right">
          {current && <img src={current.image} alt="item" />}
        </div>
      </div>

      {/* BUTTON ROW */}
      <div className="alphabet-row">
        {data.map((item, i) => (
          <button
            key={i}
            className={`alpha-btn ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          >
            {mode === "alphabet" ? item.letter : item.number}
          </button>
        ))}
      </div>
    </div>
  );
}