// BoxBreathing.js
import React from "react";
import BreathingTimer from "./BreathingTimer";

const steps = [
  { label: "Inhale", duration: 4 },
  { label: "Hold", duration: 4 },
  { label: "Exhale", duration: 4 },
  { label: "Hold", duration: 4 },
];

const BoxBreathing = () => (
  <div className="breathing-type">
    <h2>🟦 Box Breathing</h2>
    <BreathingTimer steps={steps} />
  </div>
);

export default BoxBreathing;