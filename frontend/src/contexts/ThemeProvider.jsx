import React, { createContext, useContext, useEffect } from 'react';

const ThemeContext = createContext({
  theme: 'light',
  colors: {
    background: '#FAFAFA',
    card: '#FFFFFF',
    primary: 'emerald',
    secondary: 'teal',
  }
});

export function ThemeProvider({ children }) {
  useEffect(() => {
    // Force light mode and configure root styles
    const root = window.document.documentElement;
    root.classList.remove('dark');
    root.classList.add('light');
    root.style.colorScheme = 'light';
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: 'light' }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
