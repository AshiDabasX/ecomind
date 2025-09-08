// src/pages/Journaling/PersonalizedPrompts.js

import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { generateJournalPromptsFromResult } from '../../services/ai';
import BackButton from '../Common/BackButton';
import './Journaling.css';

const PersonalizedPrompts = () => {
  const location = useLocation();
  const [prompts, setPrompts] = useState(location.state?.prompts || []);
  const [loading, setLoading] = useState(false);

  const testResult = location.state?.testResult;

  const handleGeneratePrompts = async () => {
    setLoading(true);
    try {
      const newPrompts = await generateJournalPromptsFromResult(testResult);
      setPrompts(newPrompts);
    } catch (error) {
      console.error("Failed to generate prompts", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="test-page">
      <BackButton />
      <h2 className="page-title">✨ Your Personalized Prompts</h2>

      <button
        className="primary-button"
        onClick={handleGeneratePrompts}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate New Prompts"}
      </button>

      {prompts.length > 0 ? (
        <div className="prompt-grid">
          {prompts.map((prompt, index) => (
            <div key={index} className="prompt-card glass-box">
              <h3>📝 Prompt {index + 1}</h3>
              <p>{prompt}</p>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ color: '#ddd', marginTop: '2rem' }}>
          No prompts yet. Click the button to generate!
        </p>
      )}
    </div>
  );
};

export default PersonalizedPrompts;