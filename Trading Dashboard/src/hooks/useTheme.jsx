import { useLocalStorage } from './useLocalStorage';
import { useEffect } from 'react';

/**
 * Custom hook for theme management
 */
export const useTheme = () => {
  const [theme, setTheme] = useLocalStorage('trading-dashboard-theme', 'dark');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark');
  };

  return { theme, toggleTheme, isDark: theme === 'dark' };
};
