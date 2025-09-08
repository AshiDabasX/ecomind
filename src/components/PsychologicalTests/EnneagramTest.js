// src/components/PsychologicalTests/EnneagramTest.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../Common/BackButton';
import './TestsStyles.css';
import { analyzeEnneagram } from '../../services/ai';

// Enneagram Questions for each type (6 questions per type)
const enneagramQuestions = {
  1: [
    "I hold myself to very high standards, and I feel guilty if I don’t meet them.",
    "I often notice errors or things that could be improved in my environment.",
    "I strive to be morally upright, even when no one is watching.",
    "I dislike laziness and sloppiness in myself or others.",
    "I feel responsible for making things right when they go wrong.",
    "I can be critical of myself when I make mistakes."
  ],
  2: [
    "I often sense what others need before they say it.",
    "Helping others makes me feel valued.",
    "I sometimes put others’ needs before my own to feel needed.",
    "I feel rejected if I’m not appreciated for my support.",
    "I define my worth by how much I give to others.",
    "I struggle to say 'no' even when I’m overwhelmed."
  ],
  3: [
    "I am driven to succeed and be recognized for it.",
    "I adapt my personality depending on who I’m around.",
    "I feel anxious if I’m not being productive.",
    "I work hard to maintain a successful image.",
    "Achieving goals is more important to me than relaxing.",
    "I worry that without success, I won’t be valued."
  ],
  4: [
    "I often feel like something is missing in my life.",
    "I seek to understand my inner emotions and what makes me unique.",
    "I sometimes feel like I don’t belong or am misunderstood.",
    "I value authenticity and dislike anything that feels fake.",
    "I can become melancholy or nostalgic about things from the past.",
    "I wish I could express my emotions more freely and creatively."
  ],
  5: [
    "I prefer to think things through rather than act impulsively.",
    "I often feel overwhelmed by the needs of others and retreat into myself.",
    "I’m deeply interested in learning and gaining knowledge.",
    "I am self-sufficient and avoid depending on others.",
    "I feel anxious when others invade my personal space.",
    "I prefer solitude and need a lot of personal time to recharge."
  ],
  6: [
    "I often worry about what might go wrong in any situation.",
    "I seek security and stability in my relationships.",
    "I am very loyal to my friends and family, but I often doubt others.",
    "I need to feel supported and often look for reassurance from others.",
    "I feel safest when I follow rules and guidelines.",
    "I tend to be cautious and consider all possible risks before acting."
  ],
  7: [
    "I avoid feeling bored or stuck and seek new experiences.",
    "I am enthusiastic and energetic about life.",
    "I tend to keep my options open, and dislike feeling restricted.",
    "I struggle with focusing on one thing for too long and need variety.",
    "I try to stay optimistic, even when things are difficult.",
    "I avoid negative feelings and try to keep life light and fun."
  ],
  8: [
    "I dislike feeling vulnerable or dependent on others.",
    "I stand up for myself and others, even when it’s difficult.",
    "I feel powerful when I am in control of a situation.",
    "I have a strong desire to protect and take care of others.",
    "I tend to take charge and assert my opinions in group settings.",
    "I find it hard to show weakness or ask for help."
  ],
  9: [
    "I avoid conflict and prefer to keep things peaceful and calm.",
    "I tend to go along with what others want, rather than assert my own opinions.",
    "I often feel disconnected from my own desires and preferences.",
    "I don’t like making decisions, as I fear upsetting others.",
    "I feel at peace when everything is harmonious and flowing smoothly.",
    "I tend to neglect my own needs and put others’ needs first."
  ]
};

const scale = ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"];

const EnneagramTest = () => {
  const [responses, setResponses] = useState(Array(54).fill(0)); // 54 questions total
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (value) => {
    const updated = [...responses];
    updated[currentIndex] = parseInt(value);
    setResponses(updated);
  };

  const handleNext = () => {
    if (currentIndex < 53) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await analyzeEnneagram(responses);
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
      <h2 className="test-title">🧠 Enneagram Personality Test</h2>
      <p className="test-subtitle">Answer the following questions to determine your Enneagram type.</p>

      <div className="glass-card">
        <div className="question-header">
          <span>Question {currentIndex + 1} of 54</span>
          <h3>{enneagramQuestions[Math.floor(currentIndex / 6) + 1][currentIndex % 6]}</h3>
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
          {currentIndex < 53 ? (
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

export default EnneagramTest;