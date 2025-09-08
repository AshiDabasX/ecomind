import React from 'react';
import { useLocation } from 'react-router-dom';
import './shadowWorkStyles.css';
import BackButton from '../../Common/BackButton';

const InnerChildPrompts = () => {
  const location = useLocation();
  const prompts = location.state?.prompts || [];

  return (
    <div className="shadow-work-page">
      <BackButton />

      <h2>✨ Your Personalized Prompts</h2>
      <ul className="prompt-list">
        {prompts.map((prompt, index) => (
          <li key={index} className="prompt-card">
            {prompt}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InnerChildPrompts;