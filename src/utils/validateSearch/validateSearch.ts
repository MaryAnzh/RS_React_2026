import type { CharactersParamsPayloadType } from '~types';

export const validateCatalogSearch = (
  raw: Record<string, unknown>,
): CharactersParamsPayloadType => {
  const page = Number(raw.page);
  return {
    page: Number.isInteger(page) && page > 0 ? page : 1,
    search: typeof raw.search === 'string' && raw.search !== '' ? raw.search : undefined,
  };
};
