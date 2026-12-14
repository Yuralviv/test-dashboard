'use client';

import type { User } from '@/types/user';
import { axiosClient } from '@/lib/api/axios-client';
import { unwrapApiData } from '@/lib/api/unwrap-api-response';
import { clearTokens, getAccessToken, getRefreshToken, setTokens } from '@/lib/auth/token-storage';

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return 'Request failed';
}

interface CrmUserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'CUSTOMER' | 'MANAGER' | 'ADMIN';
}

interface CrmLoginResponse {
  accessToken: string;
  refreshToken?: string;
  user: CrmUserProfile;
}

interface CrmRefreshResponse {
  accessToken: string;
  refreshToken?: string;
}

function mapUser(user: CrmUserProfile): User {
  return {
    id: user.id,
    name: `${user.firstName} ${user.lastName}`.trim(),
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    role: user.role,
  };
}

function unwrapUserProfile(payload: unknown): CrmUserProfile {
  const unwrapped = unwrapApiData<CrmUserProfile | { user: CrmUserProfile }>(payload);

  if ('user' in unwrapped && unwrapped.user) {
    return unwrapped.user;
  }

  return unwrapped as CrmUserProfile;
}

export interface SignInWithPasswordParams {
  email: string;
  password: string;
}

export interface ChangePasswordParams {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

class AuthClient {
  async signInWithPassword(params: SignInWithPasswordParams): Promise<{ error?: string }> {
    try {
      const { data } = await axiosClient.post('/auth/login', params);
      const auth = unwrapApiData<CrmLoginResponse>(data);

      if (!auth.accessToken) {
        return { error: 'Invalid login response' };
      }

      setTokens(auth.accessToken, auth.refreshToken);
      return {};
    } catch (error) {
      return { error: getErrorMessage(error) };
    }
  }

  async changePassword(params: ChangePasswordParams): Promise<{ error?: string }> {
    try {
      await axiosClient.patch('/auth/crm/reset-password', params);
      return {};
    } catch (error) {
      return { error: getErrorMessage(error) };
    }
  }

  async getUser(): Promise<{ data?: User | null; error?: string }> {
    if (!getAccessToken() && !getRefreshToken()) {
      return { data: null };
    }

    try {
      const { data } = await axiosClient.get('/auth/me');
      return { data: mapUser(unwrapUserProfile(data)) };
    } catch {
      const refreshToken = getRefreshToken();

      if (!refreshToken) {
        clearTokens();
        return { data: null };
      }

      try {
        const { data } = await axiosClient.post('/auth/refresh', { refreshToken });
        const refreshed = unwrapApiData<CrmRefreshResponse>(data);

        if (!refreshed.accessToken) {
          clearTokens();
          return { data: null, error: 'Invalid refresh response' };
        }

        setTokens(refreshed.accessToken, refreshed.refreshToken ?? refreshToken);

        const { data: profile } = await axiosClient.get('/auth/me');
        return { data: mapUser(unwrapUserProfile(profile)) };
      } catch (refreshError) {
        clearTokens();
        return { data: null, error: getErrorMessage(refreshError) };
      }
    }
  }

  async signOut(): Promise<{ error?: string }> {
    clearTokens();
    return {};
  }
}

export const authClient = new AuthClient();
