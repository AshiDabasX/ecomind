// components/Mindfulness/BreathingHome.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./MindfulnessStyles.css";

const BreathingHome = () => {
  const navigate = useNavigate();

  const breathingTypes = [
    {
      title: "Box Breathing",
      emoji: "📦",
      description: "Inhale 4s • Hold 4s • Exhale 4s • Hold 4s",
      path: "/mindfulness/breathing/box",
    },
    {
      title: "4-7-8 Breathing",
      emoji: "🫁",
      description: "Inhale 4s • Hold 7s • Exhale 8s",
      path: "/mindfulness/breathing/478",
    },
    {
      title: "Simple Deep Breathing",
      emoji: "🌬️",
      description: "Inhale deeply • Exhale slowly",
      path: "/mindfulness/breathing/deep",
    },
    // You can add more styles here
  ];

  return (
    <div className="mindfulness-home">
      <h1 className="mindfulness-title">Breathing Techniques</h1>
      <div className="mindfulness-cards">
        {breathingTypes.map(({ title, emoji, description, path }) => (
          <div
            className="glass-card"
            key={title}
            onClick={() => navigate(path)}
          >
            <h2>{emoji} {title}</h2>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BreathingHome;