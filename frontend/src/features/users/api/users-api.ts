import { apiClient } from '@/lib/api-client';
import type { User, CreateUserInput } from '../types/users';

export const getUsers = async (): Promise<User[]> =>
  (await apiClient.get<{ data: User[] }>('/users')).data.data;

export const createUser = async (input: CreateUserInput): Promise<User> =>
  (await apiClient.post<{ data: User }>('/users', input)).data.data;

export const deleteUser = (id: string): Promise<void> => apiClient.delete(`/users/${id}`);

export const assignRoles = async (input: { userId: string; roleIds: string[] }): Promise<User> =>
  (await apiClient.post<{ data: User }>('/roles/assign', input)).data.data;
