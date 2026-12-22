import {
  ABORT_ERROR,
  INVALID_JSON,
  NETWORK_ERROR,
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
      return { status: 'error', error: ABORT_ERROR };
    return {
      status: 'error',
      error: `${NETWORK_ERROR} or ${TO_MANY_REQUESTS}`,
    };
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    if (!response.ok) {
      return { status: 'error', error: `HTTP ${response.status}` };
    }
    return { status: 'error', error: `${INVALID_JSON} ${url}` };
  }

  if (isApiError(data)) {
    return { status: 'error', error: data.error };
  }

  if (!response.ok) {
    if (response.status === 429) {
      return { status: 'error', error: TO_MANY_REQUESTS };
    }
    return { status: 'error', error: `HTTP ${response.status}` };
  }

  if (!isData(data)) {
    return { status: 'error', error: `${UNEXPECTED_RESPONSE} ${url}` };
  }

  return { status: 'success', data };
};
