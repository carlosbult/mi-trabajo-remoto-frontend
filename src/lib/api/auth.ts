import { apiClient } from './client';
import { User, TokenPair, LoginInput, RegisterInput } from '@/types';

export const authApi = {
  register: async (data: RegisterInput): Promise<User> => {
    return apiClient.post<User>('/auth/register', data, { skipAuth: true });
  },

  login: async (credentials: LoginInput): Promise<TokenPair> => {
    return apiClient.post<TokenPair>('/auth/token/pair', credentials, { skipAuth: true });
  },

  refreshToken: async (refresh: string): Promise<TokenPair> => {
    return apiClient.post<TokenPair>('/auth/token/refresh', { refresh }, { skipAuth: true });
  },

  getMe: async (token?: string): Promise<User> => {
    return apiClient.get<User>('/auth/me', token ? { token } : undefined);
  },
};
