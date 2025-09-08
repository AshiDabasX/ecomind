// src/components/Journaling/ShadowWork/EmotionalBlocksPrompts.js

import React from 'react';
import { useLocation } from 'react-router-dom';
import BackButton from '../../Common/BackButton';
import './shadowWorkStyles.css';

const EmotionalBlocksPrompts = () => {
  const { state } = useLocation();
  const prompts = state?.prompts || [];

  return (
    <div className="shadow-work-page">
      <BackButton />
      <h2>💢 Emotional Block Prompts</h2>

      {prompts.length > 0 ? (
        <ul className="prompt-list">
          {prompts.map((prompt, i) => (
            <li key={i} className="prompt-card">🧱 {prompt}</li>
          ))}
        </ul>
      ) : (
        <p>⚠️ No prompts found. Try generating them first.</p>
      )}
    </div>
  );
};

export default EmotionalBlocksPrompts;