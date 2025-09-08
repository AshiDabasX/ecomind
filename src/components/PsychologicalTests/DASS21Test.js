// src/components/PsychologicalTests/DASS21Test.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../Common/BackButton';
import './TestsStyles.css';
import { analyzeDASS21 } from '../../services/ai';

const dass21Questions = [
  "I couldn’t seem to experience any positive feeling at all.",
  "I just couldn’t seem to get going.",
  "I felt that I had nothing to look forward to.",
  "I felt that I was rather useless.",
  "I felt that life was meaningless.",
  "I felt down-hearted and blue.",
  "I was unable to become enthusiastic about anything.",
  "I was aware of dryness of my mouth.",
  "I experienced difficulty in breathing (e.g., shortness of breath).",
  "I experienced a sensation of choking.",
  "I had difficulty relaxing.",
  "I felt nervous and 'stressed.'",
  "I felt I was close to panic.",
  "I felt I was trembling or shaking.",
  "I found it hard to wind down.",
  "I tended to over-react to situations.",
  "I felt that I was using a lot of nervous energy.",
  "I found myself getting agitated.",
  "I was unable to relax.",
  "I was too nervous or anxious to enjoy normal activities.",
  "I felt that I was rather touchy."
];

const scale = ["Did not apply", "Applied some", "Applied a lot", "Applied very much"];

const DASS21Test = () => {
  const [responses, setResponses] = useState(Array(dass21Questions.length).fill(0));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (value) => {
    const updated = [...responses];
    updated[currentIndex] = parseInt(value);
    setResponses(updated);
  };

  const handleNext = () => {
    if (currentIndex < dass21Questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await analyzeDASS21(responses);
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
      <h2 className="test-title">🧠 DASS-21 Test</h2>
      <p className="test-subtitle">How have you been feeling over the last two weeks? Answer each question below.</p>

      <div className="glass-card">
        <div className="question-header">
          <span>Question {currentIndex + 1} of {dass21Questions.length}</span>
          <h3>{dass21Questions[currentIndex]}</h3>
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
          {currentIndex < dass21Questions.length - 1 ? (
            <button onClick={handleNext}>➡️ Next Question</button>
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

export default DASS21Test;