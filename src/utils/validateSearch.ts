import type { CharactersParamsPayload } from '~types';

export const validateCatalogSearch = (search: Record<string, unknown>): CharactersParamsPayload => {
  const page = Number(search.page);
  return {
    page: Number.isInteger(page) && page > 0 ? page : undefined,
    name: typeof search.name === 'string' && search.name !== '' ? search.name : undefined,
  };
};
