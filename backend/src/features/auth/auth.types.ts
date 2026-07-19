import type { Permission } from '../roles/role.types.js';

export interface AuthenticatedUser {
  userId: string;
  permissions: Permission[];
}
