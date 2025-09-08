import React from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../Common/BackButton';
import './TestsStyles.css';

const exercises = [
  {
    title: "Challenge All-or-Nothing Thinking",
    description: "Write down situations where you thought in extremes. Try to find the middle ground and reframe your thoughts.",
  },
  {
    title: "Counter Overgeneralization",
    description: "Identify times you made sweeping conclusions. List exceptions or positive outcomes to balance your thinking.",
  },
  {
    title: "Filter Positivity",
    description: "Each day, list at least three positive things that happened to avoid focusing only on the negatives.",
  },
  {
    title: "Accept the Positive",
    description: "When you receive praise, instead of dismissing it, write it down and reflect on why it might be true.",
  },
  {
    title: "Stop Mind Reading",
    description: "Before assuming what others are thinking, ask yourself: 'Do I have any real evidence for this belief?'",
  },
  {
    title: "Reframe Catastrophic Thoughts",
    description: "When imagining worst-case scenarios, also think about the best and most likely outcomes.",
  },
  {
    title: "Question Emotional Reasoning",
    description: "When you feel a strong emotion, ask: 'Does this feeling mean it’s actually true?' Gather facts first.",
  },
  {
    title: "Replace 'Should' Statements",
    description: "Notice when you use words like 'should' or 'must'. Rephrase them into preferences or desires.",
  },
  {
    title: "Drop the Labels",
    description: "Instead of labeling yourself or others after a mistake, focus on the specific action — not the identity.",
  },
  {
    title: "Limit Personalization",
    description: "Remind yourself: 'Not everything is about me.' Sometimes external events are outside your control.",
  },
];

const CognitiveDistortionExercise = () => {
  const navigate = useNavigate();

  return (
    <div className="test-page">
      <BackButton />
      <h2 className="test-title">📝 Cognitive Distortion Exercises</h2>
      <p className="test-subtitle">Practical ways to challenge and change negative thought patterns.</p>

      <div className="exercise-grid">
        {exercises.map((exercise, idx) => (
          <div key={idx} className="glass-card exercise-card">
            <h3>{exercise.title}</h3>
            <p>{exercise.description}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <button onClick={() => navigate('/tests')}>🔙 Back to Tests</button>
      </div>
    </div>
  );
};

export default CognitiveDistortionExercise;