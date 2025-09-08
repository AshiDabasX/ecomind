// src/components/MoodCheckin/MoodSummaryPage.js
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SaveCheckInButton from './SaveCheckInButton';
import './MoodCheckIn.css';

const MoodSummaryPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.mood || !state?.tags || !state?.journal) {
    navigate('/mood-checkin');
    return null;
  }

  const handleSave = () => {
    const entry = {
      mood: state.mood,
      tags: state.tags,
      journal: state.journal,
      timestamp: new Date().toISOString(),
    };

    const entries = JSON.parse(localStorage.getItem('moodData') || '[]');
    localStorage.setItem('moodData', JSON.stringify([...entries, entry]));

    navigate('/mood-checkin/view-saved');
  };

  return (
    <div className="mood-checkin-container">
      <div className="glass-card">
        <h2>✅ Summary</h2>
        <p><strong>Mood:</strong> {state.mood?.emoji} {state.mood?.name}</p>
        <p><strong>Activities:</strong> {state.tags.join(', ')}</p>
        <p><strong>Reflection:</strong></p>
        <div className="summary-journal">{state.journal}</div>

        <div className="button-row">
          <button onClick={() => navigate(-1)}>⬅️ Back</button>
          <SaveCheckInButton onClick={handleSave} isSaved={false} />
        </div>
      </div>
    </div>
  );
};

export default MoodSummaryPage;