// src/components/MoodCheckIn/ViewSaved.js
import React from "react";
import { useNavigate } from "react-router-dom";

const ViewSaved = () => {
  const navigate = useNavigate();

  const viewSavedEntries = () => {
    const savedEntries = JSON.parse(localStorage.getItem("moodData") || "[]");
    if (savedEntries.length === 0) {
      alert("No saved check-ins yet!");
    } else {
      navigate("/saved-entries");
    }
  };

  return (
    <button className="view-saved-btn" onClick={viewSavedEntries}>
      View Saved
    </button>
  );
};

export default ViewSaved;