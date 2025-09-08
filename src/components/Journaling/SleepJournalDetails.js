import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './SleepJournalDetails.css';

const SleepJournalDetails = () => {
  const { entryIndex } = useParams();
  const navigate = useNavigate();
  const [entry, setEntry] = useState(null);

  useEffect(() => {
    const savedEntries = JSON.parse(localStorage.getItem('sleepJournal') || '[]');
    const currentEntry = savedEntries[entryIndex];

    if (currentEntry) {
      setEntry(currentEntry);
    } else {
      navigate('/journaling/sleep');
    }
  }, [entryIndex, navigate]);

  const handleSaveAnalysis = () => {
    if (!entry) return;

    const savedEntries = JSON.parse(localStorage.getItem('sleepJournal') || '[]');
    const existingEntryIndex = savedEntries.findIndex(
      (item) => item.timestamp === entry.timestamp
    );

    if (existingEntryIndex === -1) {
      savedEntries.push(entry);
      localStorage.setItem('sleepJournal', JSON.stringify(savedEntries));
    }

    navigate('/journaling/sleep-journal-saved');
  };

  if (!entry) return <p>Loading...</p>;

  return (
    <div className="sleep-journal-details">
      <h2>Sleep Journal - Analysis</h2>

      <div className="entry-details">
        <p><strong>Sleep Time:</strong> {entry.sleepTime}</p>
        <p><strong>Wake Time:</strong> {entry.wakeTime}</p>
        <p><strong>Sleep Description:</strong> {entry.sleepText}</p>

        {/* Analysis in glassmorphic box */}
        <div className="glass-analysis-box">
          <strong>Analysis:</strong>
          <p>{entry.analysis || 'No analysis available.'}</p>
        </div>
      </div>

      <div className="button-group">
        <button onClick={handleSaveAnalysis}>💾 Save Analysis</button>
      </div>
    </div>
  );
};

export default SleepJournalDetails;