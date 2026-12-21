import type { GENDERS, STATUSES } from '~constants';
import type { KeysTemplateType } from './common';

export type CharacterStatusType = KeysTemplateType<typeof STATUSES>;
export type CharacterGenderType = KeysTemplateType<typeof GENDERS>;

export type NamedResourceType = {
  name: string;
  url: string;
};

export type CharacterType = {
  id: number;
  name: string;
  status: CharacterStatusType;
  species: string;
  type: string;
  gender: CharacterGenderType;
  origin: NamedResourceType;
  location: NamedResourceType;
  image: string;
  episode: string[];
  url: string;
  created: string;
};

export type PageInfoType = {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
};

export type CharactersPageType = {
  info: PageInfoType;
  results: CharacterType[];
};

export type ApiErrorType = {
  error: string;
};

export type ApiResponseType<T> =
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };

export type CharactersParamsPayloadType = { search?: string; page?: number };
