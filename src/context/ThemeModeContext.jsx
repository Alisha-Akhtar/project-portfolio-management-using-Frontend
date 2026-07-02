import { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import createAppTheme from '../app/theme/theme';
import { STORAGE_KEYS } from '../utils/storageKeys';
import { getItem, setItem } from '../utils/localStorage';

const ThemeModeContext = createContext(undefined);

/**
 * Provides the current color mode (light/dark) to the whole app and
 * exposes a toggle function. The active MUI theme is derived from this
 * mode, so switching it updates every color across the application.
 */
export function ThemeModeProvider({ children }) {
  const [mode, setMode] = useState(() => getItem(STORAGE_KEYS.THEME_MODE, 'light'));

  const toggleMode = useCallback(() => {
    setMode((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      setItem(STORAGE_KEYS.THEME_MODE, next);
      return next;
    });
  }, []);

  const theme = useMemo(() => createAppTheme(mode), [mode]);

  const value = useMemo(() => ({ mode, toggleMode }), [mode, toggleMode]);

  return (
    <ThemeModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode() {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) throw new Error('useThemeMode must be used within ThemeModeProvider');
  return ctx;
}
