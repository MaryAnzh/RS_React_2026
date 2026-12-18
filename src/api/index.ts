import type {
  ApiResponseType,
  CharacterType,
  CharactersPageType,
  CharactersParamsPayload,
} from '~types';
import { isCharacter, isCharactersPage } from './dto';
import { getData } from './service';
import { EMPTY_PAGE } from '~constants';

const BASE_URL = 'https://rickandmortyapi.com/api';
const NOTHING_HERE = 'There is nothing here';

export const getCharacters = async ({
  name,
  page,
}: CharactersParamsPayload): Promise<ApiResponseType<CharactersPageType>> => {
  const query = new URLSearchParams();
  if (name) query.set('name', name);
  if (page) query.set('page', String(page));

  const result = await getData<CharactersPageType>(
    `${BASE_URL}/character?${query}`,
    isCharactersPage,
  );
  if (result.status === 'error' && result.error === NOTHING_HERE) {
    return { status: 'success', data: EMPTY_PAGE };
  }
  return result;
};

export const getCharacter = (id: number): Promise<ApiResponseType<CharacterType>> =>
  getData(`${BASE_URL}/character/${id}`, isCharacter);

export type { CharactersParamsPayload };
