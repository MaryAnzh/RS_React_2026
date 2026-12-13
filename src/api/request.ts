export type RequestErrorKind = 'network' | 'http' | 'city-not-found' | 'bad-json';

export class RequestError extends Error {
  readonly kind: RequestErrorKind;

  constructor(kind: RequestErrorKind, message: string) {
    super(message);
    this.name = 'RequestError';
    this.kind = kind;
  }
}

export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

export async function getJson(url: URL, signal?: AbortSignal): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new RequestError('network', 'Network request failed');
  }
  if (!response.ok) throw new RequestError('http', `Request failed with status ${response.status}`);
  try {
    return await response.json();
  } catch {
    throw new RequestError('bad-json', 'Response is not valid JSON');
  }
}

export async function getValidated<T>(
  url: URL,
  guard: (value: unknown) => value is T,
  signal?: AbortSignal,
): Promise<T> {
  const data = await getJson(url, signal);
  if (!guard(data)) throw new RequestError('bad-json', 'Unexpected response shape');
  return data;
}
