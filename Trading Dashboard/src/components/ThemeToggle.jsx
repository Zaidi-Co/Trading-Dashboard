import { Sun, Moon } from 'lucide-react';
import { memo } from 'react';

/**
 * Theme toggle button component
 */
export const ThemeToggle = memo(({ isDark, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-2 rounded-lg bg-gray-200 dark:bg-gray-700 px-4 py-2 text-sm font-medium text-gray-900 dark:text-gray-100 transition-all hover:bg-gray-300 dark:hover:bg-gray-600"
      aria-label="Toggle theme"
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4" />
          <span className="hidden sm:inline">Light</span>
        </>
      ) : (
        <>
          <Moon className="h-4 w-4" />
          <span className="hidden sm:inline">Dark</span>
        </>
      )}
    </button>
  );
});

ThemeToggle.displayName = 'ThemeToggle';
