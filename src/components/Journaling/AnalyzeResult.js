import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { analyzeJournalEntry } from '../../services/ai';
import './JournalAnalyzer.css';

const AnalyzeResult = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const entryText = location.state?.entryText;

  useEffect(() => {
    const analyze = async () => {
      if (!entryText) return;
      setLoading(true);
      try {
        const result = await analyzeJournalEntry(entryText);
        setAnalysis(result);
      } catch {
        setAnalysis("Something went wrong. Try again later.");
      } finally {
        setLoading(false);
      }
    };
    analyze();
  }, [entryText]);

  const handleSave = () => {
    const saved = JSON.parse(localStorage.getItem('analyzedJournals') || '[]');
    saved.push({
      text: entryText,
      analysis,
      date: new Date().toISOString()
    });
    localStorage.setItem('analyzedJournals', JSON.stringify(saved));
    navigate('/journaling/analyzer/saved');
  };

  return (
    <div className="journal-analyzer-page">
      <h2>Analysis Result</h2>
      {loading ? (
        <p>Analyzing...</p>
      ) : (
        <>
          <div className="analysis-result">
            <p>{analysis}</p>
          </div>
          <div className="analyzer-buttons">
            <button onClick={handleSave}>Save Entry</button>
          </div>
        </>
      )}
    </div>
  );
};

export default AnalyzeResult;