// src/components/MoodCheckIn/ActivityTags.js
import React from "react";
import { activityTags } from "./moodData";

const ActivityTags = ({ selectedTags, setSelectedTags }) => {
  const toggleTag = (tag) => {
    setSelectedTags(
      selectedTags.includes(tag)
        ? selectedTags.filter((t) => t !== tag)
        : [...selectedTags, tag]
    );
  };

  return (
    <div className="tag-section">
      <h3>What activities did you do?</h3>
      <div className="tag-list">
        {activityTags.map((tag) => (
          <span
            key={tag}
            className={`tag ${selectedTags.includes(tag) ? "selected" : ""}`}
            onClick={() => toggleTag(tag)}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ActivityTags;