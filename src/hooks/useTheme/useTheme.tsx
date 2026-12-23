import { useContext } from 'react';
import { ThemeContext } from '~context';
import { USE_THEME_MESSAGE } from '../../constants/dictionary';

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(USE_THEME_MESSAGE);
  }

  return context;
}
