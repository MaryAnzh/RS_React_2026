import { THEMES } from '~constants';

export type ThemesType = (typeof THEMES)[keyof typeof THEMES];
