import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateCustomPrompts } from '../../services/ai';
import '../Journaling/ShadowWork/shadowWorkStyles.css';
import BackButton from '../Common/BackButton';

const defaultPrompts = [
  "What are you grateful for today?",
  "Describe a challenge you overcame recently.",
  "Write about someone who inspires you.",
  "How do you recharge emotionally?",
  "What did you learn about yourself this week?",
];

const JournalPrompts = () => {
  const [customInput, setCustomInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiPrompts, setAiPrompts] = useState([]);
  const [hasGenerated, setHasGenerated] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!customInput.trim()) return;

    setLoading(true);
    try {
      const prompts = await generateCustomPrompts(customInput, 'journaling');
      setAiPrompts(prompts);
      setHasGenerated(true);
    } catch (err) {
      setAiPrompts(["⚠️ Something went wrong. Please try again later."]);
    }
    setLoading(false);
  };

  const handleViewPrompts = () => {
    navigate('/journaling/prompts/generated', {
      state: { prompts: aiPrompts },
    });
  };

  return (
    <div className="shadow-work-page">
      <BackButton />
      <h2>📝 Daily Journal Prompts</h2>
      <p>Use these to begin your reflection:</p>

      <ul className="prompt-list">
        {defaultPrompts.map((prompt, i) => (
          <li key={i} className="prompt-card">🪶 {prompt}</li>
        ))}
      </ul>

      <div className="custom-input-block">
        <label htmlFor="journalCustom">Want to go deeper? Tell us what you're working through:</label>
        <div className="input-and-buttons">
          <textarea
            id="journalCustom"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="e.g. I want to explore my goals and motivations..."
          />
          <div className="button-side">
            <button 
              className="generate-prompts-button" 
              onClick={handleGenerate} 
              disabled={loading}
            >
              {loading ? 'Thinking...' : '🔮 Generate Prompts'}
            </button>
            {hasGenerated && (
              <button 
                className="view-prompts-button" 
                onClick={handleViewPrompts}
              >
                📖 View Generated Prompts
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JournalPrompts;