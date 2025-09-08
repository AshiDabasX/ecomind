import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../Journaling/Journaling.css';
import BackButton from '../Common/BackButton';
import GenerateJournalPromptsButton from '../Common/GenerateJournalPromptsButton';

const JournalingDashboard = ({ testResults }) => {
  const [personalizedPrompts, setPersonalizedPrompts] = useState([]);

  useEffect(() => {
    if (testResults) {
      const prompts = generatePersonalizedPrompts(testResults);
      setPersonalizedPrompts(prompts);
    }
  }, [testResults]);

  const generatePersonalizedPrompts = (results) => {
    const prompts = [];

    if (results?.type === "bigfive") {
      const { Neuroticism, Openness } = results.scores || {};

      if (Neuroticism > 3.5) {
        prompts.push("Write about a recent moment of emotional overwhelm. How did you manage it?");
      }
      if (Openness > 4) {
        prompts.push("Describe a time when your curiosity led to something wonderful or unexpected.");
      }
    }

    return prompts;
  };

  const handleUpdatePrompts = (newPrompts) => {
    setPersonalizedPrompts(newPrompts);
  };

  return (
    <div className="journaling-dashboard">
      <BackButton />
      <h2>📓 Journaling Hub</h2>
      <p>Pick a journaling path that speaks to you today:</p>

      <div className="journal-options">
        {/* Start Journaling */}
        <Link to="/journaling/start" className="journal-card glassmorphic-link">
          <h3>✍️ Start Journaling</h3>
          <p className="sub-line">Start your writing journey here</p>
        </Link>

        {/* Personalized Prompts */}
        {personalizedPrompts.length > 0 && (
          <Link to="/journaling/prompts" className="journal-card glassmorphic-link">
            <h3>📋 Journal Prompts</h3>
            <p className="sub-line">Tailored prompts based on your test results</p>
          </Link>
        )}

        {/* AI Prompt Generator */}
        <GenerateJournalPromptsButton 
          testResult={testResults} 
          testType={testResults?.type}
          onPromptsGenerated={handleUpdatePrompts}
        />

        {/* Journal Analyzer */}
        <Link to="/journaling/analyzer" className="journal-card glassmorphic-link">
          <h3>📊 Journal Analyzer</h3>
          <p className="sub-line">Discover patterns and themes in your writing</p>
        </Link>

        {/* Shadow Work */}
        <Link to="/journaling/shadow" className="journal-card glassmorphic-link">
          <h3>🌓 Shadow Work</h3>
          <p className="sub-line">Explore your hidden thoughts and feelings</p>
        </Link>

        {/* Feelings Chat */}
        <Link to="/journaling/feelings" className="journal-card glassmorphic-link">
          <h3>💬 Chat About Feelings</h3>
          <p className="sub-line">Express what’s in your heart</p>
        </Link>

        {/* Worry Journal */}
        <Link to="/journaling/worry" className="journal-card glassmorphic-link">
          <h3>😟 Worry Journal</h3>
          <p className="sub-line">Unload what's weighing on your mind</p>
        </Link>

        {/* ✅ New: Sleep Journal */}
        <Link to="/journaling/sleep" className="journal-card glassmorphic-link">
          <h3>🛏 Sleep Journal</h3>
          <p className="sub-line">Reflect on your sleep patterns and rest</p>
        </Link>
      </div>
    </div>
  );
};

export default JournalingDashboard;