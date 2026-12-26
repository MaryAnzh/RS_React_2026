import { DARK, LIGHT, SECONDARY, TOGGLE_THEME } from '~constants';
import { useTheme } from '~hooks';
import { Button } from '../ui';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      text={theme === LIGHT ? DARK : LIGHT}
      colorVariant={SECONDARY}
      type="button"
      onClick={toggleTheme}
      aria-label={TOGGLE_THEME}
      aria-pressed={theme === LIGHT}
    />
  );
}
