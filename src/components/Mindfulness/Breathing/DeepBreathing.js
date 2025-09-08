// DeepBreathing.js
import React from "react";
import BreathingTimer from "./BreathingTimer";

const steps = [
  { label: "Inhale", duration: 4 },
  { label: "Exhale", duration: 6 },
];

const DeepBreathing = () => (
  <div className="breathing-type">
    <h2>🌬 Simple Deep Breathing</h2>
    <BreathingTimer steps={steps} />
  </div>
);

export default DeepBreathing;