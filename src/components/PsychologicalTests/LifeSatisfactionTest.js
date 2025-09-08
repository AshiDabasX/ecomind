import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeLifeSatisfaction } from '../../services/ai';
import BackButton from '../Common/BackButton';
import './TestsStyles.css';

const questions = [
  "In most ways my life is close to my ideal.",
  "The conditions of my life are excellent.",
  "I am satisfied with my life.",
  "So far I have gotten the important things I want in life.",
  "If I could live my life over, I would change almost nothing."
];

const scale = [
  "Strongly Disagree",
  "Disagree",
  "Slightly Disagree",
  "Neither Agree nor Disagree",
  "Slightly Agree",
  "Agree",
  "Strongly Agree"
];

const LifeSatisfactionTest = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState(Array(questions.length).fill(4));
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (value) => {
    const updated = [...responses];
    updated[currentIndex] = parseInt(value);
    setResponses(updated);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await analyzeLifeSatisfaction(responses);
      navigate('/tests/results', { state: { result } });
    } catch (error) {
      alert("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="test-page">
      <BackButton />
      <h2 className="test-title">🌟 Life Satisfaction Test</h2>
      <p className="test-subtitle">How satisfied are you with your life overall?</p>

      <div className="glass-card">
        <div className="question-header">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <h3>{questions[currentIndex]}</h3>
        </div>

        <div className="answer-options">
          {scale.map((label, idx) => (
            <label key={idx}>
              <input
                type="radio"
                name={`q-${currentIndex}`}
                value={idx + 1}
                checked={responses[currentIndex] === idx + 1}
                onChange={(e) => handleChange(e.target.value)}
              />
              {label}
            </label>
          ))}
        </div>

        <div className="navigation-buttons">
          {currentIndex < questions.length - 1 ? (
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

export default LifeSatisfactionTest;