import React from 'react';
import { Link } from 'react-router-dom';
import './TestsDashboard.css'; // Import styles

const TestsDashboard = () => {
  return (
    <div className="tests-dashboard">
      <h2>🧠 Psychological Tests</h2>
      <p>Explore different psychological tests to gain insights into your mental health:</p>

      <div className="tests-list">
        <div className="test-card">
          <Link to="/tests/big-five">
            <h3>Big Five Personality Test</h3>
            <p>Measure your personality traits across five major dimensions (OCEAN).</p>
          </Link>
        </div>

        <div className="test-card">
          <Link to="/tests/phq9">
            <h3>PHQ-9 (Depression)</h3>
            <p>Gold-standard tool to assess the severity of depressive symptoms.</p>
          </Link>
        </div>

        <div className="test-card">
          <Link to="/tests/gad7">
            <h3>GAD-7 (Anxiety)</h3>
            <p>Screen for and measure the severity of generalized anxiety disorder.</p>
          </Link>
        </div>

        <div className="test-card">
          <Link to="/tests/dass21">
            <h3>DASS-21</h3>
            <p>Assess levels of depression, anxiety, and stress in a combined scale.</p>
          </Link>
        </div>

        <div className="test-card">
          <Link to="/tests/enneagram">
            <h3>Enneagram Personality Test</h3>
            <p>Discover your core motivations, fears, and personality type.</p>
          </Link>
        </div>

        <div className="test-card">
          <Link to="/tests/attachment-style">
            <h3>Attachment Style Questionnaire</h3>
            <p>Understand how you connect with others emotionally and relationally.</p>
          </Link>
        </div>

        <div className="test-card">
          <Link to="/tests/cognitive-distortion">
            <h3>Cognitive Distortion Quiz</h3>
            <p>Identify and challenge irrational thinking patterns that affect your mood.</p>
          </Link>
        </div>

        <div className="test-card">
          <Link to="/tests/self-compassion">
            <h3>Self-Compassion Scale (Short Form)</h3>
            <p>Evaluate how kind you are to yourself during difficult times.</p>
          </Link>
        </div>

        <div className="test-card">
          <Link to="/tests/values-assessment">
            <h3>Values Assessment</h3>
            <p>Clarify your core values to align actions with what truly matters to you.</p>
          </Link>
        </div>

        <div className="test-card">
          <Link to="/tests/life-satisfaction">
            <h3>Life Satisfaction Scale</h3>
            <p>Gain a snapshot of your overall sense of well-being and contentment.</p>
          </Link>
        </div>

        <div className="test-card">
          <Link to="/tests/bpi">
            <h3>Burnout and Productivity Inventory (BPI)</h3>
            <p>Evaluate burnout risk and personal energy balance to prevent overwhelm.</p>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default TestsDashboard;