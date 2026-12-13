export const UNITS = {
  METRIC: 'metric',
  IMPERIAL: 'imperial',
} as const;

export const UNIT_SYMBOLS = {
  [UNITS.METRIC]: '°C',
  [UNITS.IMPERIAL]: '°F',
} as const;
