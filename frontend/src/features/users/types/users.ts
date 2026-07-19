import type { Role, User } from '@/features/auth/types/auth';

export type { User, Role };

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  roleIds: string[];
}
