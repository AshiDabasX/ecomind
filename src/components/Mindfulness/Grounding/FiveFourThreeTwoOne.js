import React, { useState } from "react";
import "../MindfulnessStyles.css";

const steps = [
  { prompt: "👀 Name 5 things you can see", type: "see" },
  { prompt: "🖐️ Name 4 things you can touch", type: "touch" },
  { prompt: "👂 Name 3 things you can hear", type: "hear" },
  { prompt: "👃 Name 2 things you can smell", type: "smell" },
  { prompt: "👅 Name 1 thing you can taste", type: "taste" },
];

const FiveFourThreeTwoOne = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState(Array(5).fill(""));

  const handleInputChange = (e) => {
    const newResponses = [...responses];
    newResponses[currentStep] = e.target.value;
    setResponses(newResponses);
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      alert("You're grounded 🌿 Great job!");
    }
  };

  return (
    <div className="mindfulness-exercise-container">
      <h2>{steps[currentStep].prompt}</h2>
      <textarea
        rows="5"
        value={responses[currentStep]}
        onChange={handleInputChange}
        placeholder="Type your response here..."
      />
      <button onClick={handleNext} className="start-btn">
        {currentStep < steps.length - 1 ? "Next" : "Finish"}
      </button>
    </div>
  );
};

export default FiveFourThreeTwoOne;