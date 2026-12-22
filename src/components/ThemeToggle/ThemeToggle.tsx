import { DARK, LIGHT, TOGGLE_THEME } from '~constants';
import { useTheme } from '~hooks';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={TOGGLE_THEME}
      aria-pressed={theme === DARK}
    >
      {theme === LIGHT ? DARK : LIGHT}
    </button>
  );
}
