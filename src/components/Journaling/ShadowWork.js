import React from 'react';
import { Link } from 'react-router-dom';
import './Journaling.css';
import BackButton from '../Common/BackButton';

const ShadowWork = () => {
  return (
    <div className="journaling-dashboard">
      <BackButton />
      <h2>🌓 Shadow Work</h2>
      <p>Explore deep-rooted patterns and connect with your inner self:</p>

      <div className="journal-options">
        <Link to="/journaling/shadow/inner-child" className="journal-card glassmorphic-link">
          🧒 Inner Child Reconnection
          <p className="sub-line">Connect with your inner child and heal.</p>
        </Link>

        <Link to="/journaling/shadow/patterns" className="journal-card glassmorphic-link">
          🧠 Childhood Patterns
          <p className="sub-line">Uncover recurring childhood patterns.</p>
        </Link>

        <Link to="/journaling/shadow/blocks" className="journal-card glassmorphic-link">
          💢 Emotional Blocks
          <p className="sub-line">Identify and heal your emotional blocks.</p>
        </Link>
      </div>
    </div>
  );
};

export default ShadowWork;