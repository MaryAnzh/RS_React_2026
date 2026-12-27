import { DARK, LIGHT, SECONDARY, TOGGLE_THEME } from '~constants';
import { useTheme } from '~hooks';
import { Button } from '../ui';
import type { HTMLAttributes } from 'react';

export function ThemeToggle(rest: HTMLAttributes<HTMLButtonElement>) {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      title={`Go to ${theme === LIGHT ? DARK : LIGHT} theme`}
      colorVariant={SECONDARY}
      iconName={theme === LIGHT ? 'moon' : 'sun'}
      IconButton
      type="button"
      onClick={toggleTheme}
      aria-label={TOGGLE_THEME}
      aria-pressed={theme === LIGHT}
      {...rest}
    />
  );
}
