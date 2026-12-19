import type {
  ApiErrorType,
  CharacterType,
  CharactersPageType,
  NamedResourceType,
  PageInfoType,
} from '~types';
import { GENDERS, STATUSES } from '~constants';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;
const isString = (value: unknown): value is string => typeof value === 'string';
const isNumber = (value: unknown): value is number => typeof value === 'number';
const isNullableString = (value: unknown): value is string | null =>
  value === null || isString(value);

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((v) => isString(v));

const isOneOf = <T extends string>(options: readonly T[], value: unknown): value is T =>
  typeof value === 'string' && (options as readonly string[]).includes(value);

const isNamedResource = (value: unknown): value is NamedResourceType =>
  isRecord(value) && isString(value.name) && isString(value.url);

const isPageInfo = (value: unknown): value is PageInfoType =>
  isRecord(value) &&
  isNumber(value.count) &&
  isNumber(value.pages) &&
  isNullableString(value.next) &&
  isNullableString(value.prev);

export const isCharacter = (value: unknown): value is CharacterType =>
  isRecord(value) &&
  isNumber(value.id) &&
  isString(value.name) &&
  isOneOf(Object.values(STATUSES), value.status) &&
  isString(value.species) &&
  isString(value.type) &&
  isOneOf(Object.values(GENDERS), value.gender) &&
  isNamedResource(value.origin) &&
  isNamedResource(value.location) &&
  isString(value.image) &&
  isStringArray(value.episode) &&
  isString(value.url) &&
  isString(value.created);

export const isCharactersPage = (value: unknown): value is CharactersPageType =>
  isRecord(value) &&
  isPageInfo(value.info) &&
  Array.isArray(value.results) &&
  value.results.every(isCharacter);

export const isApiError = (value: unknown): value is ApiErrorType =>
  isRecord(value) && isString(value.error);
