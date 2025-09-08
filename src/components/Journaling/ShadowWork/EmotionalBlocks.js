// src/components/Journaling/ShadowWork/EmotionalBlocks.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateCustomPrompts } from '../../../services/ai'; // Using AI.js function to generate prompts
import './shadowWorkStyles.css';
import BackButton from '../../Common/BackButton';

const initialPrompts = [
  "What emotions do you feel blocked from expressing?",
  "How does fear prevent you from achieving your full potential?",
  "When was the last time you felt emotionally overwhelmed?",
  "What childhood experience caused emotional numbness?",
  "What would emotional freedom feel like to you?"
];

const EmotionalBlocks = () => {
  const [customInput, setCustomInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiPrompts, setAiPrompts] = useState([]);
  const [showInput, setShowInput] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!customInput.trim()) return;

    setLoading(true);
    try {
      const prompts = await generateCustomPrompts(customInput, 'emotional blocks');
      setAiPrompts(prompts);
    } catch (error) {
      setAiPrompts(["⚠️ Something went wrong. Please try again later."]);
    }
    setLoading(false);
  };

  const handleViewPrompts = () => {
    navigate('/journaling/shadow/emotional-blocks/prompts', {
      state: { prompts: aiPrompts }
    });
  };

  return (
    <div className="shadow-work-page">
      <BackButton />
      <h2>💢 Emotional Blocks</h2>
      <p>Reflect on the emotional blocks that prevent you from moving forward:</p>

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
          <label htmlFor="customPrompt">What emotional blocks are holding you back?</label>
          <div className="input-generate-wrapper">
            <textarea
              id="customPrompt"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="e.g. I find it hard to express sadness because of past rejections..."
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

export default EmotionalBlocks;