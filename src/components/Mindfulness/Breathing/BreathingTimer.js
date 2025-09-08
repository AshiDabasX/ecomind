// BreathingTimer.js
import React, { useEffect, useState } from "react";
import "../MindfulnessStyles.css";

const BreathingTimer = ({ steps }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [count, setCount] = useState(steps[0].duration);

  useEffect(() => {
    let timer;
    if (isRunning && count > 0) {
      timer = setTimeout(() => setCount((prev) => prev - 1), 1000);
    } else if (isRunning && count === 0) {
      const next = (stepIndex + 1) % steps.length;
      setStepIndex(next);
      setCount(steps[next].duration);
    }
    return () => clearTimeout(timer);
  }, [isRunning, count, stepIndex, steps]);

  const start = () => {
    setIsRunning(true);
    setStepIndex(0);
    setCount(steps[0].duration);
  };

  const stop = () => {
    setIsRunning(false);
    setStepIndex(0);
    setCount(steps[0].duration);
  };

  return (
    <div className="breathing-box">
      <div className="breathing-display">
        <h3>{steps[stepIndex].label}</h3>
        <p className="breathing-count">{count}</p>
      </div>
      <div className="breathing-controls">
        <button onClick={start} className="start-btn">Start</button>
        <button onClick={stop} className="stop-btn">Stop</button>
      </div>
    </div>
  );
};

export default BreathingTimer;