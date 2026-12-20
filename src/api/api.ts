import { EMPTY_PAGE, NOTHING_HERE } from '~constants';
import type {
  ApiResponseType,
  CharacterType,
  CharactersPageType,
  CharactersParamsPayload,
} from '~types';
import { isCharacter, isCharactersPage } from '~utils';

import { getData } from './service/service';

const BASE_URL = 'https://rickandmortyapi.com/api';

export const getCharacters = async (
  { name, page }: CharactersParamsPayload,
  signal?: AbortSignal,
): Promise<ApiResponseType<CharactersPageType>> => {
  const query = new URLSearchParams();
  if (name) query.set('name', name);
  if (page) query.set('page', String(page));

  const result = await getData<CharactersPageType>(
    `${BASE_URL}/character?${query}`,
    isCharactersPage,
    signal,
  );
  if (result.status === 'error' && result.error === NOTHING_HERE) {
    return { status: 'success', data: EMPTY_PAGE };
  }
  return result;
};

export const getCharacter = async (
  id: number,
  signal?: AbortSignal,
): Promise<ApiResponseType<CharacterType>> => {
  const result = await getData<CharacterType>(`${BASE_URL}/character/${id}`, isCharacter, signal);
  console.log(result);
  return result;
};
