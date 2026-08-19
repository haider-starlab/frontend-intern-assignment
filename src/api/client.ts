import type { ApiError } from '@/mock';

/**
 * The only module that knows `fetch` exists.
 *
 * Every failure — network, non-2xx, unparseable body — leaves here as an
 * ApiRequestError, so callers never have to branch on `res.ok` or guess at the
 * error shape.
 */
export class ApiRequestError extends Error {
  /** HTTP status, or 0 when the request never reached the server. */
  readonly status: number;
  /** Machine-readable code from the API, e.g. 'DEVICE_UNREACHABLE'. */
  readonly code: string;
  /** Present on 422 responses, keyed by field name. */
  readonly fieldErrors: Record<string, string> | null;

  constructor(
    status: number,
    code: string,
    message: string,
    fieldErrors: Record<string, string> | null = null,
  ) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }

  /**
   * 4xx means the request itself was wrong or refused — a retry would fail
   * identically. Drives the retry policy in queryClient.ts.
   */
  get isRetryable(): boolean {
    return this.status === 0 || this.status >= 500;
  }
}

/** Error bodies are either { code, message } or, on 422, { errors: {...} }. */
function toApiRequestError(status: number, body: unknown): ApiRequestError {
  if (body && typeof body === 'object') {
    if ('errors' in body) {
      const fieldErrors = (body as { errors: Record<string, string> }).errors;
      const first = Object.values(fieldErrors)[0] ?? 'Validation failed';
      return new ApiRequestError(status, 'VALIDATION_FAILED', first, fieldErrors);
    }
    if ('code' in body && 'message' in body) {
      const { code, message } = body as ApiError;
      return new ApiRequestError(status, code, message);
    }
  }
  return new ApiRequestError(status, 'UNKNOWN', `Request failed with status ${status}`);
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, {
      ...init,
      headers: { Accept: 'application/json', ...init?.headers },
    });
  } catch {
    // fetch only rejects when the request never completed — offline, DNS, CORS.
    throw new ApiRequestError(0, 'NETWORK_ERROR', 'Could not reach the server', null);
  }

  // 204 and friends have no body to parse.
  const raw = res.status === 204 ? null : await res.text();
  const body: unknown = raw ? safeParse(raw) : null;

  if (!res.ok) throw toApiRequestError(res.status, body);

  return body as T;
}

function safeParse(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  return request<T>(path, { method: 'GET', signal });
}

export function apiPost<T>(path: string, body?: unknown, signal?: AbortSignal): Promise<T> {
  return request<T>(path, {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}
