import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './SleepJournalSaved.css';

const SleepJournalSaved = () => {
  const entries = JSON.parse(localStorage.getItem('sleepJournal') || '[]');
  const [page, setPage] = useState(0);
  const perPage = 8;
  const navigate = useNavigate();

  const paginated = entries.slice(page * perPage, (page + 1) * perPage);

  return (
    <div className="saved-sleep-container">
      <div className="top-bar">
        <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
        <h2>📁 Saved Sleep Journals</h2>
      </div>
      <div className="sleep-grid">
        {paginated.map((entry, index) => (
          <div key={index} className="sleep-card">
            <p><strong>Date:</strong> {new Date(entry.timestamp).toLocaleDateString()}</p>
            <p><strong>Sleep:</strong> {entry.sleepTime || '--'} → {entry.wakeTime || '--'}</p>
            <p><strong>Entry:</strong> {entry.sleepText.slice(0, 40)}...</p>
            <Link to={`/journaling/sleep-journal-details/${page * perPage + index}`}>🔍 View Details</Link>
          </div>
        ))}
      </div>
      <div className="pagination-controls">
        <button disabled={page === 0} onClick={() => setPage(page - 1)}>← Previous</button>
        <span>Page {page + 1}</span>
        <button disabled={(page + 1) * perPage >= entries.length} onClick={() => setPage(page + 1)}>Next →</button>
      </div>
    </div>
  );
};

export default SleepJournalSaved;