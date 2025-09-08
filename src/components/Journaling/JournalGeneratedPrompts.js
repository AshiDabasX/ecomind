import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../Journaling/ShadowWork/shadowWorkStyles.css';
import BackButton from '../Common/BackButton';

const JournalGeneratedPrompts = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const prompts = state?.prompts || [];

  console.log("Received prompts:", prompts);

  return (
    <div className="shadow-work-page">
      <BackButton />
      <h2>✨ Your Personalized Prompts</h2>

      {prompts.length > 0 ? (
        <ul className="prompt-list">
          {prompts.map((prompt, i) => (
            <li key={i} className="prompt-card">🌟 {prompt}</li>
          ))}
        </ul>
      ) : (
        <p>❗ No prompts to show. Please generate prompts first.</p>
      )}

      <button className="back-btn" onClick={() => navigate(-1)}>
        🔙 Back
      </button>
    </div>
  );
};

export default JournalGeneratedPrompts;