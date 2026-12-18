import type { ApiResponseType } from '~types';

export const getData = async <T>(url: string): Promise<ApiResponseType<T>> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch data from ${url}`);
  }
  const data = await response.json();
  return data;
};
