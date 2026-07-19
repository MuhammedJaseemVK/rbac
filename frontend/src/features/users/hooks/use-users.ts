'use client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { assignRoles, createUser, deleteUser, getRoles, getUsers } from '../api/users-api';
import type { CreateUserInput } from '../types/users';
const key = ['users'];

export const useUsers = (enabled = true) => useQuery({ queryKey: key, queryFn: getUsers, enabled });

export const useRoles = (enabled = true) =>
  useQuery({ queryKey: ['roles'], queryFn: getRoles, enabled });

export const useUserMutations = () => {
  const client = useQueryClient();
  const refresh = () => client.invalidateQueries({ queryKey: key });
  
  return {
    create: useMutation({
      mutationFn: (input: CreateUserInput) => createUser(input),
      onSuccess: refresh,
    }),
    remove: useMutation({ mutationFn: deleteUser, onSuccess: refresh }),
    assign: useMutation({ mutationFn: assignRoles, onSuccess: refresh }),
  };
};
