import { createContext, useContext, useEffect, useState } from 'react';

export const THEMES = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
  { value: 'high-contrast', label: 'Alto contraste' },
  { value: 'protanopia', label: 'Protanopia (dificultad con el rojo)' },
  { value: 'deuteranopia', label: 'Deuteranopia (dificultad con el verde)' },
  { value: 'tritanopia', label: 'Tritanopia (dificultad con el azul-amarillo)' },
];

const STORAGE_KEY = 'igp-theme';
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem(STORAGE_KEY) || 'light');

  useEffect(() => {
    const root = document.documentElement;
    THEMES.forEach(({ value }) => root.classList.remove(`theme-${value}`));
    if (theme !== 'light') root.classList.add(`theme-${theme}`);
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme debe usarse dentro de ThemeProvider');
  return ctx;
}
