// src/components/Journaling/ShadowWork/ChildhoodPatterns.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateCustomPrompts } from '../../../services/ai'; 
import './shadowWorkStyles.css';
import BackButton from '../../Common/BackButton';

const initialPrompts = [
  "What childhood event shaped you the most?",
  "When did you first feel like you had to hide your true self?",
  "What behavior patterns from childhood do you notice repeating in your adult life?",
  "How did your caregivers influence your coping mechanisms?",
  "What lessons did you learn in childhood that no longer serve you?"
];

const ChildhoodPatterns = () => {
  const [customInput, setCustomInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiPrompts, setAiPrompts] = useState([]);
  const [showInput, setShowInput] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!customInput.trim()) return;

    setLoading(true);
    try {
      const prompts = await generateCustomPrompts(customInput, 'childhood patterns');
      setAiPrompts(prompts);
      localStorage.setItem('childhoodGeneratedPrompts', JSON.stringify(prompts)); // Save for fallback
    } catch (error) {
      setAiPrompts(["⚠️ Something went wrong. Please try again later."]);
    }
    setLoading(false);
  };

  const handleViewPrompts = () => {
    navigate('/journaling/shadow/childhood-patterns/prompts', {
      state: { prompts: aiPrompts }
    });
  };

  return (
    <div className="shadow-work-page">
      <BackButton />
      <h2>🧠 Childhood Patterns</h2>
      <p>Reflect on the patterns that were formed in your childhood:</p>

      <ul className="prompt-list">
        {initialPrompts.map((prompt, i) => (
          <li key={i} className="prompt-card">📝 {prompt}</li>
        ))}
      </ul>

      {!showInput && (
        <button className="explore-deeper" onClick={() => setShowInput(true)}>
          Didn't find what you need?
        </button>
      )}

      {showInput && (
        <div className="custom-input-block">
          <label htmlFor="customPrompt">What childhood patterns would you like to explore?</label>
          <div className="input-generate-wrapper">
            <textarea
              id="customPrompt"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="e.g. I have trouble trusting others because of my childhood experiences..."
            />
            <button onClick={handleGenerate} disabled={loading}>
              {loading ? 'Thinking...' : 'Generate Prompts'}
            </button>
          </div>
        </div>
      )}

      {aiPrompts.length > 0 && (
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button className="view-prompts-button" onClick={handleViewPrompts}>
            📖 View Generated Prompts
          </button>
        </div>
      )}
    </div>
  );
};

export default ChildhoodPatterns;