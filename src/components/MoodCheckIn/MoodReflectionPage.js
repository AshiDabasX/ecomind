// src/components/MoodCheckin/MoodReflectionPage.js
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import JournalInput from './JournalInput';
import './MoodCheckIn.css';

const MoodReflectionPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [journalEntry, setJournalEntry] = useState('');

  if (!state?.mood || !state?.tags) {
    navigate('/mood-checkin');
    return null;
  }

  const handleNext = () => {
    navigate('/mood-summary', {
      state: {
        mood: state.mood,
        tags: state.tags,
        journal: journalEntry,
      },
    });
  };

  return (
    <div className="mood-checkin-container">
      <div className="glass-card">
        <h2>💭 Reflect on Your Day</h2>
        <JournalInput journalEntry={journalEntry} setJournalEntry={setJournalEntry} />
        <div className="button-row">
          <button onClick={() => navigate(-1)}>⬅️ Back</button>
          <button onClick={handleNext}>Next ➡️</button>
        </div>
      </div>
    </div>
  );
};

export default MoodReflectionPage;