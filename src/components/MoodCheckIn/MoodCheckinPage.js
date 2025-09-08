// src/components/MoodCheckin/MoodCheckinPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MoodSelector from './MoodSelector';
import ActivityTags from './ActivityTags';
import './MoodCheckIn.css';

const MoodCheckinPage = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [selectedTags, setSelectedTags] = useState([]);
  const navigate = useNavigate();

  const handleNext = () => {
    navigate('/mood-reflection', {
      state: {
        mood: selectedMood,
        tags: selectedTags,
      },
    });
  };

  return (
    <div className="mood-checkin-container">
      <div className="glass-card">
        <h2>📝 Mood Check-In</h2>
        <MoodSelector selectedMood={selectedMood} setSelectedMood={setSelectedMood} />
        <ActivityTags selectedTags={selectedTags} setSelectedTags={setSelectedTags} />
        <button className="next-button" onClick={handleNext} disabled={!selectedMood}>
          Next ➡️
        </button>
      </div>
    </div>
  );
};

export default MoodCheckinPage;