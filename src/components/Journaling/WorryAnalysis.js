import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './WorryJournal.css';

const WorryAnalysis = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { worryText, analysis } = location.state || {};

  const createHeading = (text) => {
    return text.length > 20 ? text.substring(0, 20) + '...' : text;
  };

  const handleSaveEntry = () => {
    if (!worryText) return;
    const saved = JSON.parse(localStorage.getItem('worryJournal') || '[]');
    const heading = createHeading(worryText);
    saved.push({ worryText, analysis, heading, timestamp: new Date().toISOString() });
    localStorage.setItem('worryJournal', JSON.stringify(saved));
    navigate('/journaling/worry-journal-saved');
  };

  if (!worryText || !analysis) {
    return <div className="worry-analysis">No data to display.</div>;
  }

  return (
    <div className="worry-analysis glassmorphic-box">
      <h2>🧠 Analyzed Worry</h2>
      <div className="worry-text glassmorphic-inner">
        <h3>Worry:</h3>
        <p>{worryText}</p>
      </div>
      <div className="analysis glassmorphic-inner">
        <h3>AI Insight:</h3>
        <p>{analysis}</p>
      </div>
      <div className="button-group">
        <button onClick={handleSaveEntry}>💾 Save Entry</button>
      </div>
    </div>
  );
};

export default WorryAnalysis;