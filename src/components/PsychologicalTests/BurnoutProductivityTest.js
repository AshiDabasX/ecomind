// src/components/PsychologicalTests/BurnoutProductivityTest.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../Common/BackButton';
import { analyzeBurnoutProductivity } from '../../services/ai'; // ✅ Import the function
import './TestsStyles.css';

const questions = [
  // Burnout (1–10)
  "I feel mentally or emotionally drained after work.",
  "I feel less motivated to do tasks I normally enjoy.",
  "I find it hard to recover from a stressful day.",
  "I often feel numb or emotionally distant.",
  "I feel like I’m just going through the motions.",
  "I feel irritated or impatient more than usual.",
  "I question whether what I’m doing even matters.",
  "I feel overwhelmed even by small tasks.",
  "I feel physically exhausted even when I’ve rested.",
  "I fantasize about quitting or escaping my responsibilities.",
  // Productivity (11–20)
  "I stay focused on my tasks until I finish them.",
  "I know how to prioritize and manage my time effectively.",
  "I complete most of what I plan to do each day.",
  "I feel confident in my ability to manage responsibilities.",
  "I tackle tasks without procrastinating.",
  "I manage my energy well throughout the day.",
  "I feel proud of the work I do.",
  "I regularly meet my goals and deadlines.",
  "I take breaks without feeling guilty.",
  "I finish my work feeling accomplished and not depleted."
];

const scale = ["Never", "Rarely", "Sometimes", "Often", "Always"];

const BurnoutProductivityTest = () => {
  const [index, setIndex] = useState(0);
  const [responses, setResponses] = useState(Array(20).fill(3));
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (value) => {
    const updated = [...responses];
    updated[index] = parseInt(value);
    setResponses(updated);
  };

  const handleNext = () => {
    if (index < questions.length - 1) {
      setIndex(index + 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await analyzeBurnoutProductivity(responses);
      console.log("✅ Burnout/Productivity Result:", result);
      navigate('/tests/results', { state: { result } });
    } catch (err) {
      console.error("❌ Error analyzing BPI:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="test-page">
      <BackButton />
      <h2 className="test-title">🔥 Burnout & Productivity Test</h2>
      <p className="test-subtitle">How are you really doing—mentally, emotionally, and productively?</p>

      <div className="glass-card">
        <div className="question-header">
          <span>Question {index + 1} of {questions.length}</span>
          <h3>{questions[index]}</h3>
        </div>

        <div className="answer-options">
          {scale.map((label, idx) => (
            <label key={idx}>
              <input
                type="radio"
                name={`q-${index}`}
                value={idx + 1}
                checked={responses[index] === idx + 1}
                onChange={(e) => handleChange(e.target.value)}
              />
              {label}
            </label>
          ))}
        </div>

        <div className="navigation-buttons">
          {index < questions.length - 1 ? (
            <button onClick={handleNext}>➡️ Next</button>
          ) : (
            <button onClick={handleSubmit} disabled={loading}>
              {loading ? "Analyzing..." : "📊 Submit & Get Result"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BurnoutProductivityTest;