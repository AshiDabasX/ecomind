import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../Common/BackButton';
import './TestsStyles.css';
import { analyzeAttachmentStyle } from '../../services/ai';

const questions = [
  // Secure
  "I find it easy to trust others.",
  "I feel comfortable depending on people who are close to me.",
  "I am able to share my feelings with others easily.",
  "I generally feel confident that people care about me.",
  "I feel comfortable being close to others.",
  "I find it easy to support others emotionally.",
  "I believe others will be there for me when I need them.",
  "I’m not afraid of intimacy or emotional closeness.",
  "I find comfort in relationships and feel secure when I’m with someone I trust.",

  // Anxious
  "I worry that others don’t care about me as much as I care about them.",
  "I need constant reassurance that people love me.",
  "I get anxious when I don’t receive immediate responses from someone I care about.",
  "I often fear being abandoned, even when there’s no reason.",
  "I worry that I’m not good enough for people to stay with me.",
  "I tend to become very dependent on my close relationships.",
  "I overanalyze texts and messages from people I love.",
  "I feel nervous when someone I care about pulls away.",
  "I seek closeness but often feel like it’s not enough.",

  // Avoidant
  "I value independence more than closeness in relationships.",
  "I feel uncomfortable when people get too close emotionally.",
  "I often withdraw when someone starts relying on me emotionally.",
  "I prefer to handle problems on my own, even in a relationship.",
  "I avoid discussing my feelings, even with people I trust.",
  "I worry that people will take away my freedom.",
  "I keep emotional distance, even in close relationships.",
  "I find it hard to rely on others.",
  "I sometimes feel suffocated when someone needs too much from me.",

  // Fearful-Avoidant
  "I want to be close to others, but I’m afraid of being hurt.",
  "I often feel torn between wanting intimacy and pushing people away.",
  "I struggle with trusting others, even when they haven’t hurt me.",
  "I fear rejection but also fear vulnerability.",
  "I feel emotionally unsafe in most relationships.",
  "I sabotage relationships even when I want them to work.",
  "I worry that if I open up, people will take advantage of me.",
  "I often feel emotionally overwhelmed in relationships.",
  "I want love but fear it will cause me pain."
];

const scale = ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"];

const AttachmentStyleTest = () => {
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
      const result = await analyzeAttachmentStyle(responses);
      navigate('/tests/results', { state: { result } });
    } catch (err) {
      alert("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="test-page">
      <BackButton />
      <h2 className="test-title">🧠 Attachment Style Test</h2>
      <p className="test-subtitle">How do you relate to others emotionally?</p>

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
              {loading ? "Analyzing..." : "📊 Submit"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AttachmentStyleTest;