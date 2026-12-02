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

export interface SignUpParams {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface SignInWithOAuthParams {
  provider: 'google' | 'discord';
}

export interface SignInWithPasswordParams {
  email: string;
  password: string;
}

export interface ResetPasswordParams {
  email: string;
}

class AuthClient {
  async signUp(_: SignUpParams): Promise<{ error?: string }> {
    return { error: 'Registration is available for admins only' };
  }

  async signInWithOAuth(_: SignInWithOAuthParams): Promise<{ error?: string }> {
    return { error: 'Social authentication not implemented' };
  }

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

  async resetPassword(_: ResetPasswordParams): Promise<{ error?: string }> {
    return { error: 'Password reset not implemented' };
  }

  async updatePassword(_: ResetPasswordParams): Promise<{ error?: string }> {
    return { error: 'Update reset not implemented' };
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
