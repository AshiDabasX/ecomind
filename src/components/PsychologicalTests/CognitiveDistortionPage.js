// CognitiveDistortionPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../Common/BackButton';
import './TestsStyles.css';

const CognitiveDistortionPage = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <BackButton />
      <h1>Cognitive Distortion</h1>
      <p>What would you like to do?</p>
      <div className="button-group">
        <button onClick={() => navigate('/tests/cognitive-distortion')}>🧠 Retake the Test</button>
        <button onClick={() => navigate('/tests/cognitive-distortion')}>💪 Do the Exercises</button>
      </div>
    </div>
  );
};

export default CognitiveDistortionPage;