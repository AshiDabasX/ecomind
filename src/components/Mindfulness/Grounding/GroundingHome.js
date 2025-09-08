// GroundingHome.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "../MindfulnessStyles.css"; // Adjust if needed
import { useTheme } from "../../../context/ThemeContext";

const GroundingHome = () => {
  const navigate = useNavigate();
  const { theme, themes } = useTheme();
  const selectedTheme = themes[theme];

  const cards = [
    {
      title: "5-4-3-2-1 Grounding",
      description: "Use your senses to return to the present moment.",
      path: "/mindfulness/grounding/54321",
    },
     {
      title: "Brain Dump",
      description: "Unload thoughts into categories and gain clarity.",
      path: "/mindfulness/grounding/brain-dump",
    },
    {
      title: "Body Scan",
      description: "Mentally check in with each part of your body.",
      path: "/mindfulness/grounding/body-scan",
    },
  ];

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Grounding Techniques</h2>
      <div className="card-container">
        {cards.map(({ title, description, path }) => (
          <div
            key={title}
            className="dashboard-card"
            onClick={() => navigate(path)}
            style={{
              backgroundColor: `${selectedTheme.accentColor}22`,
              border: `1px solid ${selectedTheme.accentColor}`,
              color: selectedTheme.accentColor,
              boxShadow: `0 0 10px ${selectedTheme.accentColor}55`,
              cursor: "pointer",
            }}
          >
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroundingHome;