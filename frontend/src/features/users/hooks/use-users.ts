'use client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { assignRoles, createUser, deleteUser, getUsers } from '../api/users-api';
import type { CreateUserInput } from '../types/users';
const key = ['users'];

export const useUsers = () => useQuery({ queryKey: key, queryFn: getUsers });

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
