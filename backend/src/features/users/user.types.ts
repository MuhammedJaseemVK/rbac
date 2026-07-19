import type { RoleResponse } from '../roles/role.types.js';

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  roles: RoleResponse[];
  createdAt: Date;
}

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  roleIds: string[];
}
