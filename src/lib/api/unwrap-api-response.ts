interface ApiDataResponse<T> {
  data: T;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function unwrapApiData<T>(payload: unknown): T {
  if (!isRecord(payload)) {
    throw new Error('Invalid API response');
  }

  if ('data' in payload && isRecord(payload.data)) {
    return payload.data as T;
  }

  return payload as T;
}

export type { ApiDataResponse };
