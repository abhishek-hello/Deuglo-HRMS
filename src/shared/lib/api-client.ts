export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;
  constructor(status: number, message: string, body: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

export type SearchParamValue = string | number | undefined | null;
export type SearchParams = Record<string, SearchParamValue>;

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  searchParams?: SearchParams;
}

function buildUrl(path: string, searchParams?: SearchParams): string {
  if (!searchParams) return path;
  const queryString = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (value === undefined || value === null || value === '') continue;
    queryString.set(key, String(value));
  }
  const serialized = queryString.toString();
  return serialized ? `${path}?${serialized}` : path;
}

function safeParseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function extractErrorMessage(parsedBody: unknown, fallback: string): string {
  if (parsedBody && typeof parsedBody === 'object' && parsedBody !== null && 'error' in parsedBody) {
    return String((parsedBody as { error: unknown }).error);
  }
  return fallback;
}

export async function apiFetch<TResponse>(path: string, options: RequestOptions = {}): Promise<TResponse> {
  const { body, searchParams, headers, ...fetchOptions } = options;

  const requestInit: RequestInit = {
    ...fetchOptions,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(headers ?? {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  };

  const response = await fetch(buildUrl(path, searchParams), requestInit);

  if (response.status === 204) return undefined as TResponse;

  const responseText = await response.text();
  const parsedBody: unknown = responseText ? safeParseJson(responseText) : null;

  if (!response.ok) {
    const message = extractErrorMessage(parsedBody, `Request failed: ${response.status}`);
    throw new ApiError(response.status, message, parsedBody);
  }

  if (parsedBody === null) {
    throw new ApiError(response.status, 'Empty response body', null);
  }

  return parsedBody as TResponse;
}
