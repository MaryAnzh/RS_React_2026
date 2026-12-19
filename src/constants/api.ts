import { UNKNOWN } from './dictionary';

export const STATUSES = {
  ALIVE: 'Alive',
  DEAD: 'Dead',
  UNKNOWN,
} as const;

export const GENDERS = {
  FEMALE: 'Female',
  MALE: 'Male',
  GENDERLESS: 'Genderless',
  UNKNOWN,
} as const;

export const EMPTY_PAGE = {
  info: { count: 0, pages: 0, next: null, prev: null },
  results: [],
};
