// src/components/Journaling/ShadowWork/InnerChild.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateCustomPrompts } from '../../../services/ai';
import './shadowWorkStyles.css';
import BackButton from '../../Common/BackButton';

const initialPrompts = [
  "Write a letter to your younger self.",
  "What was something you always wanted to hear as a child?",
  "Describe a childhood memory that still brings up strong emotion.",
  "What did your inner child need more of?",
  "How do you think your inner child would feel about your life now?",
];

const InnerChild = () => {
  const [customInput, setCustomInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiPrompts, setAiPrompts] = useState([]);
  const [showInput, setShowInput] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!customInput.trim()) return;

    setLoading(true);
    try {
      const prompts = await generateCustomPrompts(customInput, 'inner child');
      setAiPrompts(prompts);
    } catch (error) {
      console.error('Error generating prompts:', error);
      setAiPrompts(["⚠️ Something went wrong. Please try again later."]);
    }
    setLoading(false);
  };

  const handleViewPrompts = () => {
    navigate('/journaling/shadow/inner-child/prompts', {
      state: { prompts: aiPrompts }
    });
  };

  return (
    <div className="shadow-work-page">
      <BackButton />

      <h2>🧒 Inner Child Reconnection</h2>
      <p>Start by reflecting on any of these prompts:</p>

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
          <label htmlFor="customPrompt">What are you trying to reconnect with?</label>
          <div className="input-generate-wrapper">
            <textarea
              id="customPrompt"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="e.g. I want to understand why I always felt anxious as a child..."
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

export default InnerChild;