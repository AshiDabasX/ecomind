import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../Common/BackButton';
import './TestsStyles.css';
import { analyzeCognitiveDistortion } from '../../services/ai';

const questions = [
  // All-or-Nothing Thinking
  "I see things as all good or all bad, with no middle ground.",
  "If I fail at something, I think of myself as a total failure.",
  "If I make a mistake, I feel like everything is ruined.",
  "I have to do things perfectly, or I am worthless.",
  "I can never be satisfied with just doing something okay; it has to be perfect.",
  "I view situations as either a complete success or a complete disaster.",

  // Overgeneralization
  "When something bad happens, I expect it to always happen.",
  "If one bad thing happens, I assume everything else will go wrong too.",
  "When something negative happens, I believe it defines my entire life.",
  "I often expect that bad things will happen to me in the future.",
  "I assume that if something goes wrong once, it will always go wrong.",
  "I believe that one mistake means I’ll fail at everything.",

  // Mental Filtering
  "I focus only on the negative aspects of a situation, ignoring the positive.",
  "If something goes wrong, I dwell on it and forget about the good things that happened.",
  "I often replay negative events in my mind.",
  "I notice flaws more than I notice things that are going well.",
  "When something negative happens, I can’t stop thinking about it.",
  "I’m constantly looking for faults in situations or people.",

  // Discounting the Positive
  "When something good happens, I dismiss it as not important.",
  "I don’t believe positive compliments or feedback I receive.",
  "I downplay my achievements and focus only on my failures.",
  "I find it hard to accept praise from others.",
  "Even when things go well, I still think it’s not enough.",
  "I convince myself that the positive things in my life don’t matter much.",

  // Jumping to Conclusions – Mind Reading
  "I assume I know what others are thinking, and I believe they don’t like me.",
  "I feel like people are judging me, even when they haven’t said anything.",
  "I believe people are thinking badly about me, even if I have no evidence.",

  // Jumping to Conclusions – Fortune Telling
  "I predict that something bad will happen, even when I don’t have proof.",
  "I often imagine the worst possible outcomes in any situation.",
  "I believe I can see the future and assume it will be negative.",

  // Catastrophizing
  "I imagine the worst possible scenario and believe it will happen.",
  "When something goes wrong, I think it will have disastrous consequences.",
  "I make mountains out of molehills, imagining the situation will only get worse.",
  "I think that any small problem will become a major catastrophe.",
  "When faced with a challenge, I often think it will be unbearable.",
  "I feel like the worst thing could happen at any moment.",

  // Emotional Reasoning
  "I assume that my emotions reflect the truth of a situation.",
  "I believe that because I feel anxious or scared, something must be wrong.",
  "If I feel worthless, I believe it means I am worthless.",
  "I feel like my emotions define the way things are.",
  "I think that feeling a certain way means that something must be true.",
  "I let my negative emotions dictate my actions and decisions.",

  // “Should” Statements
  "I believe that I should always be perfect or do things perfectly.",
  "I constantly feel like I must meet certain expectations that I set for myself.",
  "I criticize myself when I don’t live up to my own standards.",
  "I often think I should always be available for others, even at my own expense.",
  "I feel guilty when I don’t do things I feel I “should” do.",
  "I’m hard on myself for not meeting my own high expectations.",

  // Labeling and Mislabeling
  "I label myself as a failure whenever I make a mistake.",
  "I believe that if I fail at one thing, I am a failure as a person.",
  "I label others negatively based on one or two incidents.",
  "I see someone as a “bad person” based on one wrong action.",
  "I sometimes label myself based on my mistakes rather than seeing them as isolated events.",
  "I believe that someone’s behavior defines who they are as a person.",

  // Personalization
  "I feel personally responsible when something goes wrong, even if I didn’t cause it.",
  "I blame myself when things don’t go as planned.",
  "I often think that I am the cause of other people’s negative emotions.",
  "I take on blame for things outside my control.",
  "I feel guilty when others are upset, even if it’s not my fault.",
  "I assume that I am to blame when situations don’t go well.",
];

const scale = ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"];

const CognitiveDistortionTest = () => {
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
      const result = await analyzeCognitiveDistortion(responses);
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
      <h2 className="test-title">🧠 Cognitive Distortion Quiz</h2>
      <p className="test-subtitle">Understand your thought patterns.</p>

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

export default CognitiveDistortionTest;