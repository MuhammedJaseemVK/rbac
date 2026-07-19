import { apiClient } from '@/lib/api-client';
import type { User } from '../types/auth';

export const login = async (input: { email: string; password: string }): Promise<User> =>
  (await apiClient.post<{ data: { user: User } }>('/auth/login', input)).data.data.user;

export const logout = (): Promise<void> => apiClient.post('/auth/logout');

export const getCurrentUser = async (): Promise<User> =>
  (await apiClient.get<{ data: User }>('/me')).data.data;

export const getPermissions = async (): Promise<string[]> =>
  (await apiClient.get<{ data: { permissions: string[] } }>('/me/permissions')).data.data
    .permissions;
