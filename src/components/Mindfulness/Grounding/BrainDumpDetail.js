import React from "react";
import { useLocation } from "react-router-dom";

const BrainDumpDetail = () => {
  const location = useLocation();
  const { text, aiOutput, timestamp } = location.state;

  return (
    <div className="mindfulness-container">
      <h2>🧠 Brain Dump Details</h2>
      <h3>Timestamp: {new Date(timestamp).toLocaleString()}</h3>
      <div className="brain-dump-text">
        <h3>Your Brain Dump:</h3>
        <p>{text}</p>
      </div>

      {aiOutput && (
        <div className="ai-response-section" style={{ marginTop: "2rem" }}>
          <h3>🧠 Reflective Insight</h3>
          <ul>
            <li><strong>Emotion Detected:</strong> {aiOutput.emotion}</li>
            <li><strong>Thinking Pattern:</strong> {aiOutput.distortion}</li>
            <li><strong>Thought Categories:</strong> {aiOutput.categories?.join(", ")}</li>
            <li><strong>Suggestions:</strong> {aiOutput.suggestions?.join(" | ")}</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default BrainDumpDetail;