import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeSelector = () => {
  const { themes, setTheme, theme } = useTheme();
  const selectedTheme = themes[theme]; // Get the selected theme properties

  return (
    <div style={{ padding: '1rem', color: selectedTheme.textColor }}> {/* Use dynamic text color */}
      <h2>Select a Theme</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {Object.entries(themes).map(([key, value]) => (
          <li
            key={key}
            onClick={() => setTheme(key)}
            style={{
              margin: '0.5rem 0',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              backgroundColor: theme === key ? value.accentColor : '#333',
              cursor: 'pointer',
              transition: 'background 0.3s',
            }}
          >
            {value.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ThemeSelector;