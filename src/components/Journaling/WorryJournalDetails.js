import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './WorryJournalDetails.css';

const WorryJournalDetails = () => {
  const { entryIndex } = useParams();
  const navigate = useNavigate();
  const entries = JSON.parse(localStorage.getItem('worryJournal') || '[]');
  const entry = entries[parseInt(entryIndex)];

  if (!entry) {
    return <div className="glassmorphic-box"><h3>Entry not found 😢</h3></div>;
  }

  return (
    <div className="saved-worry-container">
      <button onClick={() => navigate(-1)} className="back-button">← Back</button>
      <h2>📝 Worry Details</h2>
      
      <div className="worry-card">
        <h4>Date:</h4>
        <p>{new Date(entry.timestamp).toLocaleString()}</p>
      </div>

      <div className="worry-card">
        <h4>Your Worry:</h4>
        <p>{entry.worryText}</p>
      </div>

      {entry.analysis && (
        <div className="worry-card analysis-box">
          <h4>AI Analysis:</h4>
          <div className="analysis-scroll">
            <p>{entry.analysis}</p>
          </div>
        </div>
      )}

      {!entry.analysis && (
        <p className="no-analysis">⚠️ No analysis available for this entry.</p>
      )}
    </div>
  );
};

export default WorryJournalDetails;