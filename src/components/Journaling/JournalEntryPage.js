// src/components/Journaling/JournalEntryPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './JournalAnalyzer.css';

const JournalEntryPage = () => {
  const [entryText, setEntryText] = useState('');
  const navigate = useNavigate();

  const handleAnalyze = () => {
    if (!entryText.trim()) return;
    navigate('/journaling/analyzer/result', { state: { entryText } });
  };

  return (
    <div className="journal-analyzer-page">
      <h2>Journal Analyzer</h2>

      <textarea
        placeholder="Type your journal entry here..."
        value={entryText}
        onChange={(e) => setEntryText(e.target.value)}
      />

      <div className="analyzer-buttons">
        <button onClick={handleAnalyze}>Analyze Journal</button>
        <button onClick={() => navigate('/journaling/analyzer/saved')}>
          View Saved Entries
        </button>
      </div>
    </div>
  );
};

export default JournalEntryPage;