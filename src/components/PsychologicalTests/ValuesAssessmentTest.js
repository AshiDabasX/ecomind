import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeValuesAssessment } from '../../services/ai';
import BackButton from '../Common/BackButton';
import './TestsStyles.css';

const questions = [
  // Family
  "Being present and emotionally available for my family.",
  "Making time to connect and support my family members.",
  "Building strong and meaningful family relationships.",
  "Being dependable and loyal to my family.",
  // Friendships
  "Having deep, trusting friendships.",
  "Being there for my friends in times of need.",
  "Creating fun and memorable experiences with friends.",
  "Being an honest and authentic friend.",
  // Romantic Relationships
  "Maintaining a loving, respectful romantic relationship.",
  "Being emotionally available and vulnerable with my partner.",
  "Growing together through challenges and changes.",
  "Expressing love, affection, and commitment consistently.",
  // Career
  "Doing meaningful work that aligns with my values.",
  "Contributing to something greater through my profession.",
  "Growing my skills and advancing in my career.",
  "Working with integrity and purpose.",
  // Education
  "Continuously learning and expanding my knowledge.",
  "Being curious and open-minded about new ideas.",
  "Gaining wisdom through life experiences or study.",
  "Valuing education as a way to grow and improve.",
  // Health
  "Taking care of my physical health and well-being.",
  "Maintaining mental and emotional balance.",
  "Being active and feeling energized.",
  "Making healthy lifestyle choices (e.g., sleep, nutrition, movement).",
  // Spirituality
  "Connecting with something greater than myself.",
  "Living in alignment with spiritual beliefs or practices.",
  "Finding peace and meaning through spiritual connection.",
  "Practicing mindfulness, prayer, or spiritual rituals.",
  // Personal Growth
  "Challenging myself to grow emotionally and mentally.",
  "Facing fears or discomfort to become stronger.",
  "Becoming a more compassionate and self-aware person.",
  "Living in alignment with my true self.",
  // Community
  "Giving back to others or my community.",
  "Standing up for fairness, justice, or human rights.",
  "Supporting causes that matter to me.",
  "Being generous with my time, energy, or skills.",
  // Fun
  "Making time for fun, leisure, and creativity.",
  "Exploring new hobbies and joyful experiences.",
  "Having a playful and adventurous spirit.",
  "Letting myself relax and enjoy life fully."
];

const scale = [
  "Not Important",
  "Slightly Important",
  "Moderately Important",
  "Very Important",
  "Extremely Important",
];

const ValuesAssessmentTest = () => {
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
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await analyzeValuesAssessment(responses);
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
      <h2 className="test-title">💎 Values Assessment</h2>
      <p className="test-subtitle">Discover what truly matters to you in life.</p>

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

export default ValuesAssessmentTest;