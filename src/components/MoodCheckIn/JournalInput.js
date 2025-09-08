// src/components/MoodCheckIn/JournalInput.js
import React from "react";

const JournalInput = ({ journalEntry, setJournalEntry }) => {
  return (
    <div className="journal-section">
      <h3>Want to write something?</h3>
      <textarea
        value={journalEntry}
        onChange={(e) => setJournalEntry(e.target.value)}
        placeholder="Write your thoughts here..."
      />
    </div>
  );
};

export default JournalInput;