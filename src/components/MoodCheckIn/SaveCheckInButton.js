// src/components/MoodCheckIn/SaveCheckInButton.js
import React from "react";
import Confetti from "react-confetti";
import { useWindowSize } from "@react-hook/window-size";

const SaveCheckInButton = ({ onClick, isSaved }) => {
  const [width, height] = useWindowSize();

  return (
    <div className="save-button-wrap">
      {isSaved && <Confetti width={width} height={height} />}
      <button className={`save-btn ${isSaved ? "saved" : ""}`} onClick={onClick}>
        {isSaved ? "Saved!" : "Save Check-In"}
      </button>
    </div>
  );
};

export default SaveCheckInButton;