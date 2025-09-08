// components/Mindfulness/MindfulnessHome.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./MindfulnessStyles.css"; // Will live alongside this file

const MindfulnessHome = () => {
  const navigate = useNavigate();

  const exercises = [
    {
      title: "Breathing Exercises",
      description: "Calm your mind with guided breathing techniques.",
      emoji: "🌬️",
      onClick: () => navigate("/mindfulness/breathing"),
    },
    {
      title: "Grounding Techniques",
      description: "Return to the present using sensory grounding.",
      emoji: "🌿",
      onClick: () => navigate("/mindfulness/grounding"),
    },
  ];

  return (
    <div className="mindfulness-home">
      <h1 className="mindfulness-title">Mindfulness Practices</h1>
      <div className="mindfulness-cards">
        {exercises.map(({ title, description, emoji, onClick }) => (
          <div className="glass-card" key={title} onClick={onClick}>
            <h2>{emoji} {title}</h2>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MindfulnessHome;