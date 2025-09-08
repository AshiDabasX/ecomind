// src/components/MoodCheckIn/MoodSelector.js
import React from "react";
import "./MoodSelector.css"; // Add styles for bedazzle effect

const MoodSelector = ({ selectedMood, setSelectedMood }) => {
  const moods = [
    { name: "Happy", emoji: "😊" },
    { name: "Sad", emoji: "😢" },
    { name: "Angry", emoji: "😡" },
    { name: "Excited", emoji: "🤩" },
    { name: "Neutral", emoji: "😐" },
  ];

  const handleMoodClick = (mood) => {
    setSelectedMood(mood);
  };

  return (
    <div className="mood-selector-container">
      {moods.map((mood) => (
        <div
          key={mood.name}
          className={`mood-emoji ${selectedMood?.name === mood.name ? "selected" : ""}`}
          onClick={() => handleMoodClick(mood)}
        >
          <div className="emoji">{mood.emoji}</div>
        </div>
      ))}
    </div>
  );
};

export default MoodSelector;