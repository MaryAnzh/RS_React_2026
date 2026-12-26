import { THEMES } from '~constants';

export type ThemesType = (typeof THEMES)[keyof typeof THEMES];

export type ThemeContextValue = {
  theme: ThemesType;
  toggleTheme: () => void;
};
