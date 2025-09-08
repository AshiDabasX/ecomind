// src/components/Journaling/ShadowWork/ChildhoodPatternsPrompts.js

import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import BackButton from '../../Common/BackButton';
import './shadowWorkStyles.css';

const ChildhoodPatternsPrompts = () => {
  const { state } = useLocation();
  const [prompts, setPrompts] = useState([]);

  useEffect(() => {
    if (state?.prompts && state.prompts.length > 0) {
      setPrompts(state.prompts);
    } else {
      const saved = JSON.parse(localStorage.getItem('childhoodGeneratedPrompts') || '[]');
      setPrompts(saved);
    }
  }, [state]);

  return (
    <div className="shadow-work-page">
      <BackButton />
      <h2>🧠 Childhood Pattern Prompts</h2>

      {prompts.length > 0 ? (
        <ul className="prompt-list">
          {prompts.map((prompt, i) => (
            <li key={i} className="prompt-card">💭 {prompt}</li>
          ))}
        </ul>
      ) : (
        <p>⚠️ No prompts found. Try generating them first.</p>
      )}
    </div>
  );
};

export default ChildhoodPatternsPrompts;