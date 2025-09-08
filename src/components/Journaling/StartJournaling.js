import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeJournalEntry } from '../../services/ai';
import './StartJournaling.css';

export default function StartJournaling() {
  const [journalText, setJournalText] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const navigate = useNavigate();

  const handleAnalyze = async () => {
    if (!journalText.trim()) return;
    setAnalyzing(true);
    try {
      const result = await analyzeJournalEntry(journalText, selectedTags);
      navigate('/journal-analysis', { state: { analysis: result, journalText } });
    } catch (err) {
      console.error('Analysis error:', err);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleTagToggle = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="journaling-container">
      <h2>Start Journaling</h2>
      <textarea
        value={journalText}
        onChange={(e) => setJournalText(e.target.value)}
        placeholder="Write your thoughts here..."
        rows="10"
      />
      <div className="tag-options">
        {['Anxiety', 'Gratitude', 'Dream', 'Sadness', 'Reflection'].map((tag) => (
          <button
            key={tag}
            className={selectedTags.includes(tag) ? 'active-tag' : ''}
            onClick={() => handleTagToggle(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
      <div className="journaling-actions">
        <button onClick={handleAnalyze} disabled={analyzing}>
          {analyzing ? 'Analyzing...' : 'Analyze Journal'}
        </button>
        <button onClick={() => navigate('/view-saved-journals')}>
          View Saved
        </button>
      </div>
    </div>
  );
}