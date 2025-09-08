// src/components/Common/GenerateJournalPromptsButton.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateJournalPromptsFromResult } from '../../services/ai';
import './GenerateJournalPromptsButton.css';

const GenerateJournalPromptsButton = ({ testResult }) => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGeneratePrompts = async () => {
    setLoading(true);
    try {
      const result = await generateJournalPromptsFromResult(testResult);

      // Navigate to new prompts page and pass prompts + test result
      navigate('/journaling/personalized-prompts', {
        state: {
          prompts: result,
          testResult
        }
      });
    } catch (error) {
      console.error('Error generating prompts:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="journal-card glassmorphic-link">
      <h3>✨ Personalized Prompts</h3>
      <p className="sub-line">Generate journaling prompts based on your inner self</p>
      <button
        className="primary-button"
        onClick={handleGeneratePrompts}
        disabled={loading}
      >
        {loading ? 'Generating...' : 'Generate Personalized Prompts'}
      </button>
    </div>
  );
};

export default GenerateJournalPromptsButton;