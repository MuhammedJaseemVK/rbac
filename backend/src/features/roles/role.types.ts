export const PERMISSIONS = ['users:read', 'users:create', 'users:delete', 'roles:assign'] as const;
export type Permission = (typeof PERMISSIONS)[number];

export interface RoleResponse {
  id: string;
  name: string;
  permissions: Permission[];
}
