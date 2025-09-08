// BodyScan.js
import React, { useEffect, useState } from "react";
import "../MindfulnessStyles.css";
import { useTheme } from "../../../context/ThemeContext";

const steps = [
  "Close your eyes gently and take a deep breath.",
  "Focus on your scalp and the top of your head. Let go of any tension.",
  "Bring your awareness to your forehead and eyebrows. Soften the muscles.",
  "Notice your eyes and cheeks. Let them relax.",
  "Pay attention to your jaw and mouth. Unclench and let go.",
  "Move down to your neck and throat. Breathe gently.",
  "Feel your shoulders. Allow them to drop and release tension.",
  "Bring awareness to your upper arms. Notice how they feel.",
  "Now focus on your elbows and forearms. Let them be still.",
  "Feel your hands and fingers. Let them soften.",
  "Bring your attention to your chest. Feel the rhythm of your breath.",
  "Move down to your belly. Allow it to rise and fall naturally.",
  "Focus on your upper back and shoulder blades. Breathe into any tightness.",
  "Now your lower back. Gently release any holding there.",
  "Feel your hips and pelvis. Let go of any tension.",
  "Notice your thighs and knees. Let them rest.",
  "Bring awareness to your calves and ankles.",
  "Finally, feel your feet and toes. Let them completely relax.",
  "Take one final deep breath. Notice how your body feels.",
  "When you're ready, gently open your eyes."
];

const BodyScan = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const { theme, themes } = useTheme();
  const selectedTheme = themes[theme];

  useEffect(() => {
    if (currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 6000); // 6 seconds per step
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  return (
    <div
      className="mindfulness-container"
      style={{
        backgroundColor: `${selectedTheme.accentColor}11`,
        border: `1px solid ${selectedTheme.accentColor}55`,
        boxShadow: `0 0 20px ${selectedTheme.accentColor}33`,
        color: selectedTheme.accentColor,
        padding: "2rem",
        borderRadius: "15px",
        maxWidth: "700px",
        margin: "40px auto",
        textAlign: "center",
        transition: "all 0.5s ease",
      }}
    >
      <h2>🧘‍♀️ Body Scan Meditation</h2>
      <p style={{ fontSize: "1.25rem", marginTop: "2rem", minHeight: "120px" }}>
        {steps[currentStep]}
      </p>
      <p style={{ fontSize: "0.9rem", opacity: 0.6 }}>
        Step {currentStep + 1} of {steps.length}
      </p>
    </div>
  );
};

export default BodyScan;