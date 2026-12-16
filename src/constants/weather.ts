import { UNITS } from './units';

export const TEMPERATURE_UNIT_PARAM = {
  [UNITS.METRIC]: 'celsius',
  [UNITS.IMPERIAL]: 'fahrenheit',
} as const;
