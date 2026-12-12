import { LG, MD, SM, XS } from '~constants';

export const BUTTON_SIZES = {
  [LG]: {
    height: '40px',
    paddingVertical: '10px',
    paddingHorizontal: '16px',
    gap: '6px',
    borderRadius: '12px',
  },
  [MD]: {
    height: '32px',
    paddingVertical: '8px',
    paddingHorizontal: '16px',
    gap: '6px',
    borderRadius: '8px',
  },
  [SM]: {
    height: '24px',
    paddingVertical: '6px',
    paddingHorizontal: '10px',
    gap: '4px',
    borderRadius: '6px',
  },
  [XS]: {
    height: '18px',
    paddingVertical: '4px',
    paddingHorizontal: '8px',
    gap: '2px',
    borderRadius: '4px',
  },
} as const;

export const BUTTON_TEXT_SIZE = {
  [LG]: 'body-lg',
  [MD]: 'body-md',
  [SM]: 'body-sm',
  [XS]: 'body-sm',
} as const;

export const BUTTON_COLOR = {
  PRIMARY: {
    bg: 'var(--base01)',
    color: 'var(--secondary00)',
    bgHover: 'var(--base00)',
    colorHover: 'var(--secondary00)',
    bgFocus: 'var(--base00)',
    colorFocus: 'var(--secondary00)',
    borderFocus: 'var(--secondary04)',
    bgActive: 'var(--base00)',
    colorActive: 'var(--secondary03)',
  },
  SECONDARY: {
    bg: 'var(--secondary00)',
    color: 'var(--base00)',
    bgHover: 'var(--secondary02)',
    colorHover: 'var(--base01)',
    bgFocus: 'var(--secondary01)',
    colorFocus: 'var(--base00)',
    borderFocus: 'var(--secondary04)',
    bgActive: 'var(--secondary01)',
    colorActive: 'var(--base02)',
  },
  ACCENT: {
    bg: 'var(--accent02)',
    color: 'var(--white)',
    bgHover: 'var(--accent02)',
    colorHover: 'var(--white)',
    bgFocus: 'var(--accent01)',
    colorFocus: 'var(--white)',
    borderFocus: 'var(--accent04)',
    bgActive: 'var(--accent03)',
    colorActive: 'var(--white)',
  },
  GHOST: {
    bg: 'transparent',
    color: 'var(--base00)',
    bgHover: 'transparent',
    colorHover: 'var(--base01)',
    bgFocus: 'transparent',
    colorFocus: 'var(--base00)',
    borderFocus: 'var(--secondary04)',
    bgActive: 'transparent',
    colorActive: 'var(--base01)',
  },
};
