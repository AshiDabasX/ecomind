import React, { createContext, useContext, useState, useEffect } from 'react';

const themes = {
  forest: {
    name: "Forest",
    backgroundImage: "/themes/forest-whisper.jpg",
    accentColor: "#A3D9A5",
    quote: "Let your thoughts wander like the wind through the trees.",
    cardBackground: "rgba(163, 217, 165, 0.15)",
    cardShadow: "0 4px 20px rgba(163, 217, 165, 0.4)",
    fontFamily: "'Poppins', sans-serif",
    isDark: true, // Mark this as dark theme
  },
  celestial: {
    name: "Celestial",
    backgroundImage: "/themes/celestial-serenity.jpg",
    accentColor: "#B9A9F5",
    quote: "You are made of stars. Let your light echo across the mind.",
    cardBackground: "rgba(185, 169, 245, 0.15)",
    cardShadow: "0 4px 20px rgba(185, 169, 245, 0.4)",
    fontFamily: "'Kanit', sans-serif",
    isDark: true, // Mark this as dark theme
  },
  velvet: {
    name: "Velvet",
    backgroundImage: "/themes/velvet-dawn.jpg",
    accentColor: "#F4C095",
    quote: "Stillness lives in the sand. Silence strengthens the soul.",
    cardBackground: "rgba(244, 192, 149, 0.15)",
    cardShadow: "0 4px 20px rgba(244, 192, 149, 0.4)",
    fontFamily: "'Quicksand', sans-serif",
    isDark: false, // Mark this as light theme
  },
  moonlight: {
    name: "Moonlight Mirage",
    backgroundImage: "/themes/moonlight-mirage.jpg",
    accentColor: "#D4C8F4",
    quote: "Your mind is the moonlight that guides your soul.",
    cardBackground: "rgba(212, 200, 244, 0.15)",
    cardShadow: "0 4px 20px rgba(212, 200, 244, 0.4)",
    fontFamily: "'Kanit', sans-serif",
    isDark: true, // Mark this as dark theme
  }
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('forest');
  const [themeClass, setThemeClass] = useState('dark-theme'); // Default to dark theme

  useEffect(() => {
    // Apply the class dynamically based on the selected theme
    const selectedTheme = themes[theme];
    setThemeClass(selectedTheme.isDark ? 'dark-theme' : 'light-theme');
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes, themeClass }}>
      <div className={themeClass}> {/* Apply theme class here */}
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);