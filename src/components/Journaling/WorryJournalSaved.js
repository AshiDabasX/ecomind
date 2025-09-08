import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './WorryJournalSaved.css';

const WorryJournalSaved = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const entries = JSON.parse(localStorage.getItem('worryJournal') || '[]');
  
  // Define number of entries per page (4 per row)
  const entriesPerPage = 4;

  const handleNext = () => {
    if ((currentPage + 1) * entriesPerPage < entries.length) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const paginatedEntries = entries.slice(
    currentPage * entriesPerPage,
    (currentPage + 1) * entriesPerPage
  );

  return (
    <div className="saved-worry-container">
      <h2>Saved Worries</h2>
      <div className="worry-grid">
        {paginatedEntries.map((entry, index) => (
          <div key={index} className="worry-card">
            <h4>{new Date(entry.timestamp).toLocaleString()}</h4>
            <p>{entry.worryText}</p>
            {/* Correct link with dynamic entry index */}
            <Link to={`/journaling/worry-journal-details/${entries.indexOf(entry)}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>

      <div className="pagination-controls">
        <button onClick={handlePrevious} disabled={currentPage === 0}>
          Previous
        </button>
        <span>Page {currentPage + 1}</span>
        <button onClick={handleNext} disabled={(currentPage + 1) * entriesPerPage >= entries.length}>
          Next
        </button>
      </div>
    </div>
  );
};

export default WorryJournalSaved;