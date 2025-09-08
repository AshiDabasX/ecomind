import React from "react";
import { useTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = ({ onResetTheme }) => {
  const { theme, themes } = useTheme();
  const selectedTheme = themes[theme];
  const navigate = useNavigate();

  const cards = [
    {
      emoji: "💬",
      title: "Therapy Chat",
      description: "Talk with your AI therapist.",
      path: "/therapy",
    },
    {
      emoji: "🧘‍♀️",
      title: "Mindfulness",
      description: "Breathe and refocus.",
      path: "/mindfulness",
    },
    {
      emoji: "📓",
      title: "Journaling",
      description: "Write, reflect, and grow.",
      path: "/journaling",
    },
    {
      emoji: "🧠",
      title: "Psychological Tests",
      description: "Discover your personality.",
      path: "/psychological-tests",
    },
    {
      emoji: "🌀",
      title: "Mood Check-In", // <- updated title here
      description: "Track how you're feeling today.",
      path: "/mood-check-in", // <- updated route here
    },
    {
      emoji: "🎨",
      title: "Themes",
      description: "Pick a new vibe.",
      onClick: onResetTheme,
    },
  ];

  // Determine text color based on the selected theme
  let textColorClass = "";  // Will assign below based on theme

  if (selectedTheme.name === "Celestial") {
    textColorClass = "dashboard-card-dark-text";
  } else if (selectedTheme.cardBackground === 'light') {
    textColorClass = "dashboard-card-dark-text";
  } else {
    textColorClass = "dashboard-card-light-text";
  }

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Welcome Back to EchoMind</h1>
      <div className="card-container">
        {cards.map(({ emoji, title, description, path, onClick }) => (
          <div
            key={title}
            className={`dashboard-card ${textColorClass}`}
            onClick={() => path ? navigate(path) : onClick?.()}
            style={{
              backgroundColor: `${selectedTheme.accentColor}22`,
              border: `1px solid ${selectedTheme.accentColor}`,
              boxShadow: `0 0 10px ${selectedTheme.accentColor}55`,
              cursor: "pointer",
            }}
          >
            <h2 style={{ marginBottom: "8px" }}>{emoji} {title}</h2>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;