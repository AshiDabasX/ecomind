import React, { useEffect, useState } from 'react';
import './ViewSavedJournals.css';

export default function ViewSavedJournals() {
  const [savedEntries, setSavedEntries] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('savedJournals') || '[]');
    setSavedEntries(data);
  }, []);

  return (
    <div className="saved-sleep-container">
      <h2>Saved Journal Entries</h2>
      <div className="sleep-grid">
        {savedEntries.map((entry, index) => (
          <div className="sleep-card" key={index}>
            <h4>Saved on: {entry.date}</h4>
            <p><strong>Journal:</strong> {entry.journalText.slice(0, 100)}...</p>
            <p><strong>Analysis:</strong> {entry.analysis.slice(0, 120)}...</p>
          </div>
        ))}
      </div>
    </div>
  );
}