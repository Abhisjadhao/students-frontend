import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

// Define light and dark theme colors
const lightTheme = {
  bg: '#ffffff',
  bgSecondary: '#f8f9fa',
  text: '#1a1a1a',
  textSecondary: '#495057',
  border: '#dee2e6',
  navBg: '#f8f9fa',
  navText: '#1a1a1a',
  cardBg: '#ffffff',
  cardBorder: '#dee2e6',
  shadowColor: 'rgba(0, 0, 0, 0.1)',
  inputBg: '#ffffff',
  inputBorder: '#ced4da',
  inputText: '#1a1a1a',
  buttonHover: 'rgba(0, 0, 0, 0.05)',
  scrollbar: '#cccccc',
  scrollbarBg: '#f1f1f1'
};

const darkTheme = {
  bg: '#1a1a1a',
  bgSecondary: '#2d2d2d',
  text: '#e9ecef',
  textSecondary: '#adb5bd',
  border: '#404040',
  navBg: '#0f0f0f',
  navText: '#e9ecef',
  cardBg: '#2d2d2d',
  cardBorder: '#404040',
  shadowColor: 'rgba(0, 0, 0, 0.5)',
  inputBg: '#2d2d2d',
  inputBorder: '#404040',
  inputText: '#e9ecef',
  buttonHover: 'rgba(255, 255, 255, 0.1)',
  scrollbar: '#555555',
  scrollbarBg: '#2d2d2d'
};

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    // Load theme preference from localStorage
    const saved = localStorage.getItem('theme');
    if (saved) {
      return saved === 'dark';
    }
    // Check system preference
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Save theme preference to localStorage
  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Apply theme to document
  useEffect(() => {
    const theme = isDark ? darkTheme : lightTheme;
    
    // Set CSS variables
    Object.entries(theme).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--color-${key}`, value);
    });

    // Apply to body
    document.body.style.backgroundColor = theme.bg;
    document.body.style.color = theme.text;
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  const currentTheme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, ...currentTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
