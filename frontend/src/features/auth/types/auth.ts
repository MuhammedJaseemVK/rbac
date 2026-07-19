export type Permission = 'users:read' | 'users:create' | 'users:delete' | 'roles:assign';

export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  roles: Role[];
  createdAt: string;
}
