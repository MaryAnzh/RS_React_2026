import { INVALID_JSON, NETWORK_ERROR, UNEXPECTED_RESPONSE } from '~constants';
import type { ApiResponseType } from '~types';
import { isApiError } from '~utils';

export const getData = async <T>(
  url: string,
  isData: (value: unknown) => value is T,
): Promise<ApiResponseType<T>> => {
  let response: Response;
  try {
    response = await fetch(url);
  } catch {
    return { status: 'error', error: NETWORK_ERROR };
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
    return { status: 'error', error: `HTTP ${response.status}` };
  }

  if (!isData(data)) {
    return { status: 'error', error: `${UNEXPECTED_RESPONSE} ${url}` };
  }
  return { status: 'success', data };
};
