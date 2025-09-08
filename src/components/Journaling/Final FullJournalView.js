// src/components/Journaling/FullJournalView.js
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './JournalAnalyzer.css';

const FullJournalView = () => {
  const { entryIndex } = useParams();
  const navigate = useNavigate();

  const allEntries = JSON.parse(localStorage.getItem('analyzedJournals') || '[]');
  const entry = allEntries[parseInt(entryIndex)];

  if (!entry) {
    return (
      <div className="glass-journal-container">
        <h3>Entry not found 😢</h3>
        <button onClick={() => navigate(-1)}>← Back</button>
      </div>
    );
  }

  return (
    <div className="saved-worry-container">
      <button onClick={() => navigate(-1)} className="back-button">← Back</button>
      <h2>📝 Reflection Details</h2>

      <div className="worry-card">
        <h4>Date:</h4>
        <p>{new Date(entry.date).toLocaleString()}</p>
      </div>

      <div className="worry-card">
        <h4>Your Journal Entry:</h4>
        <p>{entry.text}</p>
      </div>

      {entry.analysis ? (
        <div className="worry-card analysis-box">
          <h4>AI Analysis:</h4>
          <div className="analysis-scroll">
            <p>{entry.analysis}</p>
          </div>
        </div>
      ) : (
        <p className="no-analysis">⚠️ No analysis available for this entry.</p>
      )}
    </div>
  );
};

export default FullJournalView;