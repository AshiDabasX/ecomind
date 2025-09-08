// FourSevenEight.js
import React from "react";
import BreathingTimer from "./BreathingTimer";

const steps = [
  { label: "Inhale", duration: 4 },
  { label: "Hold", duration: 7 },
  { label: "Exhale", duration: 8 },
];

const FourSevenEight = () => (
  <div className="breathing-type">
    <h2>🌿 4-7-8 Breathing</h2>
    <BreathingTimer steps={steps} />
  </div>
);

export default FourSevenEight;