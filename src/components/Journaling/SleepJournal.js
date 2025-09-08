import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeSleepEntry } from '../../services/ai';
import './SleepJournal.css';

const SleepJournal = () => {
  const [sleepText, setSleepText] = useState('');
  const [sleepTime, setSleepTime] = useState('');
  const [wakeTime, setWakeTime] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();

  const handleAnalyzeAndRedirect = async () => {
    if (!sleepText) return;
    setIsAnalyzing(true);

    const entry = {
      sleepText,
      sleepTime,
      wakeTime,
      timestamp: new Date().toISOString()
    };

    const saved = JSON.parse(localStorage.getItem('sleepJournal') || '[]');
    const index = saved.length;

    try {
      const result = await analyzeSleepEntry(sleepText);
      entry.analysis = result;

      saved.push(entry);
      localStorage.setItem('sleepJournal', JSON.stringify(saved));
      navigate(`/journaling/sleep-journal-details/${index}`);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveOnly = () => {
    if (!sleepText && !sleepTime && !wakeTime) return;

    const entry = {
      sleepText,
      sleepTime,
      wakeTime,
      timestamp: new Date().toISOString()
    };

    const saved = JSON.parse(localStorage.getItem('sleepJournal') || '[]');
    saved.push(entry);
    localStorage.setItem('sleepJournal', JSON.stringify(saved));
    navigate('/journaling/sleep-journal-saved');
  };

  return (
    <div className="sleep-journal glassmorphic-box">
      <h2>🛏 Sleep Journal</h2>

      <label>Sleep Time:</label>
      <input type="time" value={sleepTime} onChange={(e) => setSleepTime(e.target.value)} />

      <label>Wake Time:</label>
      <input type="time" value={wakeTime} onChange={(e) => setWakeTime(e.target.value)} />

      <textarea
        value={sleepText}
        onChange={(e) => setSleepText(e.target.value)}
        placeholder="Describe your sleep experience..."
      />

      <div className="inverted-triangle-buttons">
        <div className="top-row">
          <button onClick={handleAnalyzeAndRedirect} disabled={isAnalyzing}>🧠 Analyze</button>
          <button onClick={handleSaveOnly}>💾 Save</button>
        </div>
        <div className="bottom-row">
          <button onClick={() => navigate('/journaling/sleep-journal-saved')}>📂 View Saved</button>
        </div>
        {isAnalyzing && <p className="analyzing-text">Analyzing...</p>}
      </div>
    </div>
  );
};

export default SleepJournal;