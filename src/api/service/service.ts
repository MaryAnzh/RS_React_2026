import {
  ABORT_ERROR,
  ERROR,
  INVALID_JSON,
  NETWORK_ERROR,
  SUCCESS,
  TO_MANY_REQUESTS,
  UNEXPECTED_RESPONSE,
} from '~constants';
import type { ApiResponseType } from '~types';
import { isApiError } from '~utils';

export const getData = async <T>(
  url: string,
  isData: (value: unknown) => value is T,
  signal?: AbortSignal,
): Promise<ApiResponseType<T>> => {
  let response: Response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError')
      return { status: ERROR, error: ABORT_ERROR };
    return {
      status: ERROR,
      error: `${NETWORK_ERROR}`,
    };
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    if (!response.ok) {
      return { status: ERROR, error: `HTTP ${response.status}` };
    }
    return { status: ERROR, error: `${INVALID_JSON} ${url}` };
  }

  if (isApiError(data)) {
    return { status: ERROR, error: data.error };
  }

  if (!response.ok) {
    if (response.status === 429) {
      return { status: ERROR, error: TO_MANY_REQUESTS };
    }
    return { status: ERROR, error: `HTTP ${response.status}` };
  }

  if (!isData(data)) {
    return { status: ERROR, error: `${UNEXPECTED_RESPONSE} ${url}` };
  }

  return { status: SUCCESS, data };
};
