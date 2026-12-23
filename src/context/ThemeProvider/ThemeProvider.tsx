import { useCallback, useEffect, useState, type PropsWithChildren } from 'react';

import { DARK, LIGHT } from '~constants';
import type { ThemesType } from '~types';

import { ThemeContext } from '../ThemeContext';

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<ThemesType>(LIGHT);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === LIGHT ? DARK : LIGHT));
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = { theme, toggleTheme };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
