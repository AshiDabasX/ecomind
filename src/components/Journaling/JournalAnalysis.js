import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './JournalAnalysis.css';

export default function JournalAnalysis() {
  const location = useLocation();
  const navigate = useNavigate();
  const { analysis, journalText } = location.state || {};

  const handleSave = () => {
    const savedEntry = {
      journalText,
      analysis,
      date: new Date().toLocaleString(),
    };
    const existing = JSON.parse(localStorage.getItem('savedJournals') || '[]');
    existing.push(savedEntry);
    localStorage.setItem('savedJournals', JSON.stringify(existing));
    navigate('/view-saved-journals');
  };

  return (
    <div className="analysis-container">
      <h2>Journal Analysis</h2>
      <div className="glassbox">
        <p>{analysis}</p>
      </div>
      <button onClick={handleSave}>Save</button>
    </div>
  );
}