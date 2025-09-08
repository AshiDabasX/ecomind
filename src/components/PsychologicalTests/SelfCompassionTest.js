// src/components/PsychologicalTests/SelfCompassionTest.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../Common/BackButton';
import './TestsStyles.css';
import { analyzeSelfCompassion } from '../../services/ai';

const questions = [
  "I try to be understanding and patient toward those aspects of my personality I don’t like.",
  "When I fail at something important to me, I become consumed by feelings of inadequacy.", // reverse
  "When something painful happens, I try to take a balanced view of the situation.",
  "When I’m feeling down, I tend to feel like most other people are probably happier than I am.", // reverse
  "I try to see my failings as part of the human condition.",
  "When I fail at something that’s important to me, I tend to feel alone in my failure.", // reverse
  "When I’m going through a very hard time, I give myself the caring and tenderness I need.",
  "When something upsets me, I get carried away with my feelings.", // reverse
  "I try to be loving toward myself when I’m feeling emotional pain.",
  "When I see aspects of myself that I don’t like, I get down on myself.", // reverse
  "When I fail at something important to me, I try to keep things in perspective.",
  "I’m disapproving and judgmental about my own flaws and inadequacies." // reverse
];

const reverseIndices = [1, 3, 5, 7, 9, 11]; // 0-based indices for reverse-scored items

const scale = ["Almost Never", "Rarely", "Sometimes", "Often", "Almost Always"];

const SelfCompassionTest = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState(Array(questions.length).fill(3));
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (value) => {
    const updated = [...responses];
    updated[currentIndex] = parseInt(value);
    setResponses(updated);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await analyzeSelfCompassion(responses);
      navigate('/tests/results', { state: { result } });
    } catch (err) {
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="test-page">
      <BackButton />
      <h2 className="test-title">🌱 Self-Compassion Scale (Short Form)</h2>
      <p className="test-subtitle">How do you treat yourself when you're struggling?</p>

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

export default SelfCompassionTest;