import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TestOptions.css'; // we'll create a simple CSS file

const TestOptions = ({ testRoute, exerciseRoute }) => {
  const navigate = useNavigate();

  return (
    <div className="test-options-container">
      <div className="option-card" onClick={() => navigate(testRoute)}>
        <h2>📝 Take a New Test</h2>
        <p>Retake the test and check your updated results!</p>
      </div>
      <div className="option-card" onClick={() => navigate(exerciseRoute)}>
        <h2>🌱 Exercises Based on Your Test</h2>
        <p>Practice personalized activities to grow and improve!</p>
      </div>
    </div>
  );
};

export default TestOptions;