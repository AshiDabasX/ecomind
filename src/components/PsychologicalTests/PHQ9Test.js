// src/components/PsychologicalTests/PHQ9Test.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../Common/BackButton';
import './TestsStyles.css';
import { analyzePHQ9 } from '../../services/ai';

const phq9Questions = [
  "Little interest or pleasure in doing things",
  "Feeling down, depressed, or hopeless",
  "Trouble falling or staying asleep, or sleeping too much",
  "Feeling tired or having little energy",
  "Poor appetite or overeating",
  "Feeling bad about yourself—or that you are a failure or have let yourself or your family down",
  "Trouble concentrating on things, such as reading or watching television",
  "Moving or speaking so slowly that other people could have noticed? Or the opposite—being so fidgety or restless that you have been moving around more than usual",
  "Thoughts that you would be better off dead or of hurting yourself in some way",
];

const scale = [
  "Not at all",
  "Several days",
  "More than half the days",
  "Nearly every day",
];

const PHQ9Test = () => {
  const [responses, setResponses] = useState(Array(phq9Questions.length).fill(0));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (value) => {
    const updated = [...responses];
    updated[currentIndex] = parseInt(value);
    setResponses(updated);
  };

  const handleNext = () => {
    if (currentIndex < phq9Questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await analyzePHQ9(responses);
      navigate('/tests/results', { state: { result } });
    } catch (err) {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="test-page">
      <BackButton />
      <h2 className="test-title">💭 PHQ-9 Depression Screening</h2>
      <p className="test-subtitle">
        Over the last 2 weeks, how often have you been bothered by the following problem:
      </p>

      <div className="glass-card">
        <div className="question-header">
          <span>Question {currentIndex + 1} of {phq9Questions.length}</span>
          <h3>{phq9Questions[currentIndex]}</h3>
        </div>

        <div className="answer-options">
          {scale.map((label, idx) => (
            <label key={idx}>
              <input
                type="radio"
                name={`q-${currentIndex}`}
                value={idx}
                checked={responses[currentIndex] === idx}
                onChange={(e) => handleChange(e.target.value)}
              />
              {label}
            </label>
          ))}
        </div>

        <div className="navigation-buttons">
          {currentIndex < phq9Questions.length - 1 ? (
            <button onClick={handleNext}>➡️ Next</button>
          ) : (
            <button onClick={handleSubmit} disabled={loading}>
              {loading ? "Analyzing..." : "📊 Submit & Analyze"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PHQ9Test;