export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

export const THEME_KEYS = Object.keys(THEMES) as Array<keyof typeof THEMES>;

export const { LIGHT, DARK } = THEMES;
