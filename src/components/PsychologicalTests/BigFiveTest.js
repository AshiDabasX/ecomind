import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './TestsStyles.css';
import BackButton from '../Common/BackButton';
import { analyzeBigFive } from '../../services/ai';

const questions = [
  // 🔵 Openness
  { text: "I enjoy trying new things, even if they seem unfamiliar or strange.", trait: "Openness" },
  { text: "I often think about abstract concepts and philosophical ideas.", trait: "Openness" },
  { text: "I have a vivid imagination that I enjoy exploring.", trait: "Openness" },
  { text: "I enjoy creative outlets like writing, art, or music.", trait: "Openness" },
  { text: "I am curious about how things work beneath the surface.", trait: "Openness" },
  { text: "I enjoy thinking about the future and what’s possible.", trait: "Openness" },
  { text: "I find beauty in things that others may overlook.", trait: "Openness" },
  { text: "I enjoy deep conversations about life, not just surface talk.", trait: "Openness" },
  { text: "I’m open to changing my beliefs when presented with new evidence.", trait: "Openness" },
  { text: "I get bored with routines and prefer variety.", trait: "Openness" },

  // 🟢 Conscientiousness
  { text: "I make detailed plans and stick to them.", trait: "Conscientiousness" },
  { text: "I work hard to finish tasks I’ve started.", trait: "Conscientiousness" },
  { text: "I keep my space and life organized.", trait: "Conscientiousness" },
  { text: "I always try to do what’s right, even when it’s hard.", trait: "Conscientiousness" },
  { text: "I double-check my work to avoid mistakes.", trait: "Conscientiousness" },
  { text: "I find it easy to motivate myself even when I don’t feel like it.", trait: "Conscientiousness" },
  { text: "I set clear goals and follow through.", trait: "Conscientiousness" },
  { text: "I take responsibility when things go wrong.", trait: "Conscientiousness" },
  { text: "I avoid procrastination as much as possible.", trait: "Conscientiousness" },
  { text: "I feel uncomfortable when I’m late or unprepared.", trait: "Conscientiousness" },

  // 🔴 Extraversion
  { text: "I enjoy being the center of attention.", trait: "Extraversion" },
  { text: "I gain energy from spending time with others.", trait: "Extraversion" },
  { text: "I often speak first in group settings.", trait: "Extraversion" },
  { text: "I find social events exciting and fun.", trait: "Extraversion" },
  { text: "I laugh or smile easily around people.", trait: "Extraversion" },
  { text: "I enjoy meeting new people.", trait: "Extraversion" },
  { text: "I tend to lead conversations.", trait: "Extraversion" },
  { text: "I feel drained if I spend too much time alone.", trait: "Extraversion" },
  { text: "I express my emotions freely around others.", trait: "Extraversion" },
  { text: "I seek out opportunities to connect with people.", trait: "Extraversion" },

  // 🟡 Agreeableness
  { text: "I care deeply about how others feel.", trait: "Agreeableness" },
  { text: "I often go out of my way to help others.", trait: "Agreeableness" },
  { text: "I try to avoid conflict and find compromise.", trait: "Agreeableness" },
  { text: "I feel genuine happiness when others succeed.", trait: "Agreeableness" },
  { text: "I trust people unless they give me a reason not to.", trait: "Agreeableness" },
  { text: "I believe the best about others until proven otherwise.", trait: "Agreeableness" },
  { text: "I avoid being critical unless it’s truly necessary.", trait: "Agreeableness" },
  { text: "I listen to others’ feelings with patience and empathy.", trait: "Agreeableness" },
  { text: "I forgive people when they make mistakes.", trait: "Agreeableness" },
  { text: "I enjoy teamwork and cooperation over competition.", trait: "Agreeableness" },

  // 🟠 Neuroticism
  { text: "I often feel overwhelmed by stress.", trait: "Neuroticism" },
  { text: "I replay mistakes in my mind over and over.", trait: "Neuroticism" },
  { text: "I get easily irritated by small things.", trait: "Neuroticism" },
  { text: "I frequently worry about things I can’t control.", trait: "Neuroticism" },
  { text: "I sometimes feel like I’m not good enough.", trait: "Neuroticism" },
  { text: "I find it hard to relax, even when everything is fine.", trait: "Neuroticism" },
  { text: "I get nervous or anxious in unfamiliar situations.", trait: "Neuroticism" },
  { text: "My mood can change suddenly without much reason.", trait: "Neuroticism" },
  { text: "I take things more personally than I should.", trait: "Neuroticism" },
  { text: "I often fear something bad might happen, even when there’s no reason.", trait: "Neuroticism" },
];

const scale = [
  "Strongly Disagree",
  "Disagree",
  "Slightly Disagree",
  "Slightly Agree",
  "Agree",
  "Strongly Agree",
];

const BigFiveTest = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState(Array(questions.length).fill(3)); // Default: Neutral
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
      const result = await analyzeBigFive(questions, responses);
      
      // Store the result to be passed to the JournalingDashboard
      navigate('/tests/results', { state: { result } });
    } catch (err) {
      alert("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const currentQuestion = questions[currentIndex];

  return (
    <div className="test-page">
      <BackButton />

      <h2 className="test-title">🧠 Big Five Personality Test</h2>
      <p className="test-subtitle">Discover insights into your personality across five powerful traits.</p>

      <div className="glass-card">
        <div className="question-header">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <h3>{currentQuestion.text}</h3>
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
            <button onClick={handleNext}>
              ➡️ Next Question
            </button>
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

export default BigFiveTest;