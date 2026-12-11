export const MEDIA_MAX_WIDTH = {
  MOBILE: '(max-width: 767px)',
  TABLET: '(max-width: 1023px)',
  LAPTOP: '(max-width: 1240px)',
  DESKTOP_SM: '(max-width: 1440px)',
  DESKTOP_MD: '(max-width: 1600px)',
} as const;

export const MEDIA_BREAKPOINTS = {
  MOBILE: 375,
  TABLET: 768,
  LAPTOP: 1024,
  DESKTOP_SM: 1240,
  DESKTOP_MD: 1440,
  DESKTOP_LG: 1600,
  DESKTOP_XL: 1920,
} as const;

export const MEDIA_MIN_WIDTH = {
  DESKTOP_LG: '(min-width: 1600px)',
  DESKTOP_XL: '(min-width: 1920px)',
};
