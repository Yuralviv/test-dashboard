import { create, type AxiosError } from 'axios';

import { getAccessToken } from '@/lib/auth/token-storage';
import { getApiUrl } from '@/lib/get-api-url';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

function getRequestHeaders(headers?: HeadersInit): Record<string, string> {
  if (!headers) {
    return {};
  }

  if (headers instanceof Headers) {
    return Object.fromEntries(headers.entries());
  }

  if (Array.isArray(headers)) {
    return Object.fromEntries(headers);
  }

  return headers as Record<string, string>;
}

export const axiosClient = create({
  baseURL: getApiUrl(),
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; error?: string }>) => {
    const message =
      error.response?.data?.message ??
      error.response?.data?.error ??
      error.message ??
      'Request failed';

    return Promise.reject(new Error(message));
  }
);

export async function apiClient<T>(path: string, options?: RequestInit): Promise<T> {
  const headers = getRequestHeaders(options?.headers);

  try {
    const response = await axiosClient.request<T>({
      url: path,
      method: options?.method ?? 'GET',
      headers,
      data: options?.body,
    });

    return response.data;
  } catch (error) {
    if (error instanceof Error) {
      const status = (error as AxiosError<{ message?: string }>).response?.status ?? 500;
      throw new ApiError(status, error.message || 'Request failed');
    }

    throw new ApiError(500, 'Request failed');
  }
}
