import React, { useState } from "react";
import "../MindfulnessStyles.css";
import { useTheme } from "../../../context/ThemeContext";
import { analyzeBrainDump } from "../../../services/ai";
import { useNavigate } from "react-router-dom";

const BrainDump = () => {
  const { theme, themes } = useTheme();
  const selectedTheme = themes[theme];
  const navigate = useNavigate();

  const [text, setText] = useState("");
  const [aiOutput, setAiOutput] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setError(null);
    setAiOutput(null);

    try {
      const result = await analyzeBrainDump(text);
      if (result?.error) {
        setError(result.error);
      } else {
        setAiOutput(result);
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong while analyzing your thoughts.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    if (!text.trim()) return;

    const saved = JSON.parse(localStorage.getItem("brainDumps") || "[]");
    const newEntry = {
      text,
      aiOutput,
      timestamp: new Date().toISOString(),
    };
    saved.push(newEntry);
    localStorage.setItem("brainDumps", JSON.stringify(saved));
    navigate("/mindfulness/brain-dumps"); // Redirect to view all dumps
  };

  return (
    <div className="mindfulness-container">
      <h2>🧠 Brain Dump</h2>
      <p className="mindfulness-description" style={{ fontStyle: "italic" }}>
        This is your space. Dump your thoughts. No need to make sense.
      </p>

      <div className="brain-dump-flexbox">
        {/* LEFT SIDE: Text Input + Buttons */}
        <div className="brain-dump-left">
          <textarea
            className="brain-dump-textarea"
            placeholder="Just dump it here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button
              onClick={handleAnalyze}
              className="analyze-button"
              style={{
                backgroundColor: selectedTheme.accentColor,
                color: "#fff",
                padding: "0.75rem 1.5rem",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
              disabled={loading}
            >
              {loading ? "Analyzing..." : "Analyze"}
            </button>

            <button
              onClick={handleSave}
              className="analyze-button"
              style={{
                backgroundColor: selectedTheme.accentColor,
                color: "#fff",
                padding: "0.75rem 1.5rem",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Save & View All
            </button>
          </div>

          {error && (
            <p style={{ color: "red", marginTop: "1rem" }}>{error}</p>
          )}
        </div>

        {/* RIGHT SIDE: AI Reflections */}
        {aiOutput && (
          <div className="brain-dump-right ai-response-section">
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
    </div>
  );
};

export default BrainDump;