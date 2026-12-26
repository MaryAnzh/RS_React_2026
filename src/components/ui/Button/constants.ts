import { LG, MD, SM, XS } from '~constants';

export const BUTTON_SIZES = {
  [LG]: {
    height: 'auto',
    paddingVertical: '12px',
    paddingHorizontal: '16px',
    gap: '6px',
    borderRadius: '12px',
  },
  [MD]: {
    height: 'auto',
    paddingVertical: '12px',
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
  [LG]: 'body-md',
  [MD]: 'body-sm',
  [SM]: 'body-sm',
  [XS]: 'body-sm',
} as const;

export const BUTTON_COLOR = {
  PRIMARY: {
    bg: 'var(--base-02)',
    color: 'var(--text-primary)',
    bgHover: 'var(--base-03)',
    colorHover: 'var(--text-primary)',
    bgFocus: 'var(--base-02)',
    colorFocus: 'var(--text-primary)',
    borderFocus: 'currentColor',
    bgActive: 'var(--base-04)',
    colorActive: 'var(--text-primary)',
  },
  SECONDARY: {
    bg: 'var(--secondary-00)',
    color: 'var(--base-00)',
    bgHover: 'var(--secondary-01)',
    colorHover: 'var(--base-00)',
    bgFocus: 'var(--secondary-00)',
    colorFocus: 'var(--base-00)',
    borderFocus: 'currentColor',
    bgActive: 'var(--secondary-02)',
    colorActive: 'var(--base-00)',
  },
  ACCENT: {
    bg: 'var(--accent-05)',
    color: 'var(--accent-03)',
    bgHover: 'var(--accent-04)',
    colorHover: 'var(--accent-03)',
    bgFocus: 'var(--accent-00)',
    colorFocus: 'var(--accent-04)',
    borderFocus: 'var(--accent-04)',
    bgActive: 'var(--accent-02)',
    colorActive: 'var(--accent-03)',
  },
  GHOST: {
    bg: 'transparent',
    color: 'var(--text-primary)',
    bgHover: 'var(--base-02)',
    colorHover: 'var(--text-primary)',
    bgFocus: 'transparent',
    colorFocus: 'var(--text-primary)',
    borderFocus: 'currentColor',
    bgActive: 'var(--base-03)',
    colorActive: 'var(--text-primary)',
  },
};
