import { NotFoundError } from '../../common/errors/app-error.js';
import { RoleRepository } from './role.repository.js';
import type { Permission, RoleResponse } from './role.types.js';

export class RoleService {
  public constructor(private readonly roles: RoleRepository) {}

  public async list(): Promise<RoleResponse[]> {
    const roles = await this.roles.findAll();
    return roles.map((role) => ({
      id: role._id.toString(),
      name: role.name,
      permissions: role.permissions as Permission[],
    }));
  }

  public async resolveRoles(roleIds: string[]): Promise<RoleResponse[]> {
    const roles = await this.roles.findByIds(roleIds);
    
    if (roles.length !== roleIds.length){
      throw new NotFoundError('One or more roles');
    } 
    
    return roles.map((role) => ({
      id: role._id.toString(),
      name: role.name,
      permissions: role.permissions as Permission[],
    }));
  }
}
