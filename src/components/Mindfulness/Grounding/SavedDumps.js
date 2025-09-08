import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SavedBrainDumps = () => {
  const navigate = useNavigate();
  const [savedDumps, setSavedDumps] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("brainDumps") || "[]");
    setSavedDumps(saved);
  }, []);

  const handleCardClick = (dump) => {
    navigate(`/mindfulness/brain-dump/${dump.timestamp}`, { state: dump });
  };

  return (
    <div className="saved-dumps-container">
      <h2>Saved Brain Dumps</h2>
      <div className="saved-dumps-cards">
        {savedDumps.map((dump) => (
          <div
            className="saved-dump-card"
            key={dump.timestamp}
            onClick={() => handleCardClick(dump)}
          >
            <h3>{dump.text.slice(0, 50)}...</h3> {/* Preview of brain dump */}
            <p><strong>Emotion:</strong> {dump.aiOutput?.emotion}</p>
            <p><strong>Thinking Pattern:</strong> {dump.aiOutput?.distortion}</p>
            <p><strong>Remedies:</strong></p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedBrainDumps;