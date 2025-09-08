import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BackButton from '../Common/BackButton';
import './TestsStyles.css';

const TestResult = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const result = state?.result;
  const [showJournalingPrompt, setShowJournalingPrompt] = useState(false);

  if (!result) {
    return (
      <div className="test-page">
        <BackButton />
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '1.1rem', color: 'white' }}>
            ⚠️ No result found. Please complete the test first.
          </p>
        </div>
      </div>
    );
  }

  const {
    type,
    coreType,
    wings,
    insight,
    paragraph,
    feedback,
    scores,
    score,
    category,
    summary,
    depression,
    anxiety,
    stress,
    burnoutScore,
    productivityScore,
  } = result;

  const handlePromptRequest = () => {
    setShowJournalingPrompt(true);
  };

  const shouldOfferJournaling = [
    "bigfive",
    "phq9",
    "gad7",
    "dass21",
    "enneagram",
    "attachment",
    "selfcompassion",
    "values-assessment",
    "life-satisfaction",
    "burnout-productivity"
  ].includes(type);

  const getPromptIntro = () => (
    <div className="analysis-card glass-box">
      {!showJournalingPrompt ? (
        <>
          <h3>🪶 Personalized Journal Prompts</h3>
          <p>Would you like AI-generated journal prompts based on your result?</p>
          <button className="primary-button" onClick={handlePromptRequest}>
            ✨ Yes, Generate Prompts
          </button>
        </>
      ) : (
        <div className="loading-section">
          <h3>🔄 Personalized Journal Prompts</h3>
          <p>Prompts have been saved to your <strong>Personalized Journaling</strong> section. Check your journaling dashboard to start writing.</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="test-page">
      <BackButton />
      <h2>🧠 Your Test Result</h2>

      <div className="result-wrapper">

        {type === "bigfive" && (
          <>
            {scores &&
              typeof scores === 'object' &&
              Object.values(scores).some((val) => !isNaN(parseFloat(val))) ? (
              <div className="score-card glass-box">
                <h3>📊 Big Five Scores</h3>
                <ul className="result-list">
                  {Object.entries(scores).map(([trait, val], i) => {
                    const displayNames = {
                      openness: "Openness to Experience",
                      conscientiousness: "Conscientiousness",
                      extraversion: "Extraversion",
                      agreeableness: "Agreeableness",
                      neuroticism: "Neuroticism"
                    };
                    const numVal = parseFloat(val);
                    if (isNaN(numVal)) return null;
                    return (
                      <li key={i}>
                        <strong>{displayNames[trait] || trait}:</strong> {numVal.toFixed(1)} / 5
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              <div className="score-card glass-box">
                <h3>📊 Big Five Scores</h3>
                <p>We weren't able to calculate valid trait scores, but here's your personalized insight below.</p>
              </div>
            )}
            {paragraph && (
              <div className="analysis-card glass-box">
                <h3>📝 Personality Insight</h3>
                <p>{paragraph}</p>
              </div>
            )}
          </>
        )}

        {type === "phq9" && (
          <>
            <div className="score-card glass-box">
              <h3>🧪 PHQ-9 Score</h3>
              <p><strong>Total Score:</strong> {score} / 27</p>
              <p><strong>Severity:</strong> {category}</p>
            </div>
            {summary && (
              <div className="analysis-card glass-box">
                <h3>🧠 What This Might Mean</h3>
                <p>{summary}</p>
              </div>
            )}
          </>
        )}

        {type === "gad7" && (
          <>
            <div className="score-card glass-box">
              <h3>📈 GAD-7 Anxiety Score</h3>
              <p><strong>Total Score:</strong> {score} / 21</p>
              <p><strong>Severity:</strong> {category}</p>
            </div>
            {summary && (
              <div className="analysis-card glass-box">
                <h3>🧘 Anxiety Insight</h3>
                <p>{summary}</p>
              </div>
            )}
          </>
        )}

        {type === "dass21" && (
          <>
            <div className="score-card glass-box">
              <h3>📊 DASS-21 Scores</h3>
              {depression && <p><strong>Depression:</strong> {depression.score} ({depression.category})</p>}
              {anxiety && <p><strong>Anxiety:</strong> {anxiety.score} ({anxiety.category})</p>}
              {stress && <p><strong>Stress:</strong> {stress.score} ({stress.category})</p>}
            </div>
            <div className="analysis-card glass-box">
              <h3>🧠 What This Might Mean</h3>
              {depression && <p>{depression.summary}</p>}
              {anxiety && <p>{anxiety.summary}</p>}
              {stress && <p>{stress.summary}</p>}
            </div>
          </>
        )}

        {type === "enneagram" && (
          <>
            <div className="score-card glass-box">
              <h3>📊 Enneagram Type</h3>
              <p><strong>Core Type:</strong> {coreType || "N/A"}</p>
              <p><strong>Wings:</strong> {wings?.join(", ") || "N/A"}</p>
            </div>
            {insight && (
              <div className="analysis-card glass-box">
                <h3>🧠 Personalized Insight</h3>
                <p>{insight}</p>
              </div>
            )}
          </>
        )}

        {type === "attachment" && (
          <>
            <div className="score-card glass-box">
              <h3>📊 Attachment Style</h3>
              <p><strong>Primary:</strong> {coreType || "N/A"}</p>
              <p><strong>Secondary:</strong> {wings?.join(", ") || "N/A"}</p>
            </div>
            {feedback && (
              <div className="analysis-card glass-box">
                <h3>🧠 Attachment Insight</h3>
                <p>{feedback}</p>
              </div>
            )}
          </>
        )}

        {type === "cognitive-distortion" && (
          <>
            <div className="score-card glass-box">
              <h3>📊 Distortion Scores</h3>
              <ul className="result-list">
                {Array.isArray(scores) && scores.map((s, i) => (
                  <li key={i}><strong>{s.type}:</strong> {s.score}</li>
                ))}
              </ul>
            </div>
            {feedback && (
              <div className="analysis-card glass-box">
                <h3>🧠 Distortion Insight</h3>
                <p>{feedback}</p>
              </div>
            )}
          </>
        )}

        {type === "selfcompassion" && (
          <>
            <div className="score-card glass-box">
              <h3>🌱 Self-Compassion Score</h3>
              <p><strong>Average:</strong> {score} / 5</p>
            </div>
            {feedback && (
              <div className="analysis-card glass-box">
                <h3>🧠 Self-Compassion Insight</h3>
                <p>{feedback}</p>
              </div>
            )}
          </>
        )}

        {type === "values-assessment" && (
          <>
            <div className="score-card glass-box">
              <h3>📊 Values by Life Area</h3>
              <ul className="result-list">
                {Array.isArray(scores) && scores.map((item, i) => (
                  <li key={i}><strong>{item.domain}:</strong> {item.score} / 20</li>
                ))}
              </ul>
            </div>
            {feedback && (
              <div className="analysis-card glass-box">
                <h3>🧠 Values Insight</h3>
                <p>{feedback}</p>
              </div>
            )}
          </>
        )}

        {type === "life-satisfaction" && (
          <>
            <div className="score-card glass-box">
              <h3>🌟 Life Satisfaction Score</h3>
              <p><strong>Total Score:</strong> {score} / 35</p>
              <p><strong>Interpretation:</strong> {category}</p>
            </div>
            {feedback && (
              <div className="analysis-card glass-box">
                <h3>🧠 Life Satisfaction Insight</h3>
                <p>{feedback}</p>
              </div>
            )}
          </>
        )}

        {type === "burnout-productivity" && (
          <>
            <div className="score-card glass-box">
              <h3>🔥 Burnout & ⚙️ Productivity Scores</h3>
              <p><strong>Burnout:</strong> {burnoutScore} / 50</p>
              <p><strong>Productivity:</strong> {productivityScore} / 50</p>
            </div>
            {feedback && (
              <div className="analysis-card glass-box">
                <h3>🧠 Performance & Recovery Insight</h3>
                <p>{feedback}</p>
              </div>
            )}
          </>
        )}

        {shouldOfferJournaling && getPromptIntro()}
      </div>

      <div className="navigation-buttons">
        <button onClick={() => navigate("/")}>🏠 Return Home</button>
      </div>
    </div>
  );
};

export default TestResult;