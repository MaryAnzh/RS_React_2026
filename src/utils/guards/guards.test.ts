import { describe, expect, it } from 'vitest';
import { isApiError, isCharacter, isCharactersPage } from './guards';

const CHARACTER = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Earth', url: '' },
  image: '',
  episode: [],
  url: '',
  created: '',
};

const PAGE = {
  info: { count: 1, pages: 1, next: null, prev: null },
  results: [CHARACTER],
};

describe('isCharacter', () => {
  it('accepts a complete character', () => {
    expect(isCharacter(CHARACTER)).toBe(true);
  });

  it('accepts the "unknown" status and gender', () => {
    expect(isCharacter({ ...CHARACTER, status: 'unknown', gender: 'unknown' })).toBe(true);
  });

  it.each([
    ['an unknown status', { status: 'Sleeping' }],
    ['an unknown gender', { gender: 'Robot' }],
    ['a non-numeric id', { id: '1' }],
    ['an episode that is not a string array', { episode: [1] }],
    ['a missing origin', { origin: undefined }],
  ])('rejects a character with %s', (_, patch) => {
    expect(isCharacter({ ...CHARACTER, ...patch })).toBe(false);
  });

  it.each([null, 'Rick Sanchez', 42])('rejects the non-object %j', (value) => {
    expect(isCharacter(value)).toBe(false);
  });
});

describe('isCharactersPage', () => {
  it('accepts a page with valid results', () => {
    expect(isCharactersPage(PAGE)).toBe(true);
  });

  it('accepts an empty page', () => {
    expect(isCharactersPage({ info: PAGE.info, results: [] })).toBe(true);
  });

  it('rejects a page when one result is invalid', () => {
    expect(isCharactersPage({ ...PAGE, results: [CHARACTER, { id: 2 }] })).toBe(false);
  });

  it('rejects a page without info', () => {
    expect(isCharactersPage({ results: [CHARACTER] })).toBe(false);
  });

  it('rejects info with a non-numeric count', () => {
    expect(isCharactersPage({ ...PAGE, info: { ...PAGE.info, count: '1' } })).toBe(false);
  });

  it('rejects results that are not an array', () => {
    expect(isCharactersPage({ ...PAGE, results: CHARACTER })).toBe(false);
  });
});

describe('isApiError', () => {
  it('accepts an object with an error message', () => {
    expect(isApiError({ error: 'There is nothing here' })).toBe(true);
  });

  it.each([null, {}, { error: 404 }, 'error'])('rejects %j', (value) => {
    expect(isApiError(value)).toBe(false);
  });
});
