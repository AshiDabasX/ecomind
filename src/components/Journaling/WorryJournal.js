import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeWorryData } from '../../services/ai';
import './WorryJournal.css';

const WorryJournal = () => {
  const navigate = useNavigate();
  const [worryText, setWorryText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!worryText) return;

    setLoading(true);
    setError('');

    try {
      const result = await analyzeWorryData(worryText);

      // Save temporarily to localStorage so the analysis page can read it
      localStorage.setItem('latestWorryAnalysis', JSON.stringify({
        worryText,
        analysis: result,
        timestamp: new Date().toISOString(),
      }));

      navigate('/journaling/worry-journal-analysis'); // <-- Make sure this route exists
    } catch (err) {
      setError('Failed to analyze your worry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveEntry = () => {
    if (!worryText) return;

    const saved = JSON.parse(localStorage.getItem('worryJournal') || '[]');

    saved.push({
      worryText,
      analysis: '', // not analyzing here, just saving raw
      timestamp: new Date().toISOString(),
    });

    localStorage.setItem('worryJournal', JSON.stringify(saved));
    navigate('/journaling/worry-journal-saved'); // Navigate to the saved list view
  };

  return (
    <div className="worry-journal glassmorphic-box">
      <h2>😟 Worry Journal</h2>
      <textarea
        value={worryText}
        onChange={(e) => setWorryText(e.target.value)}
        placeholder="What’s been on your mind?"
        className="worry-textarea"
      />

      <div className="button-group">
        <button onClick={handleAnalyze} disabled={loading}>
          {loading ? 'Analyzing...' : 'Analyze Worry'}
        </button>

        <button onClick={handleSaveEntry}>
          💾 Save Entry
        </button>

        <button onClick={() => navigate('/journaling/worry-journal-saved')}>
          📂 View Saved Worries
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

export default WorryJournal;