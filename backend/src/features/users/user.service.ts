import bcrypt from 'bcrypt';
import { ConflictError, NotFoundError } from '../../common/errors/app-error.js';
import type { PopulatedUser } from './user.repository.js';
import { RoleService } from '../roles/role.service.js';
import { UserRepository } from './user.repository.js';
import type { CreateUserInput, UserResponse } from './user.types.js';

const serializeUser = (user: PopulatedUser): UserResponse => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  roles: user.roles.map((role) => ({
    id: role._id.toString(),
    name: role.name,
    permissions: role.permissions,
  })),
  createdAt: user.createdAt,
});

export class UserService {
  public constructor(
    private readonly users: UserRepository,
    private readonly roleService: RoleService,
  ) {}

  public async list(): Promise<UserResponse[]> {
    return (await this.users.findAll()).map(serializeUser);
  }

  public async getById(id: string): Promise<UserResponse> {
    const user = await this.users.findById(id);
    if (!user) throw new NotFoundError('User');
    return serializeUser(user);
  }

  public async create(input: CreateUserInput): Promise<UserResponse> {
    const roles = await this.roleService.resolveRoles(input.roleIds);
    try {
      const passwordHash = await bcrypt.hash(input.password, 12);
      const user = await this.users.create({ ...input, passwordHash, roles: roles.map((role) => role.id) });
      return this.getById(user._id.toString());
    } catch (error: unknown) {
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === 11000) {
        throw new ConflictError('A user with this email already exists');
      }
      throw error;
    }
  }

  public async delete(id: string, actorId: string): Promise<void> {
    if (id === actorId) throw new ConflictError('You cannot delete your own account');
    const deleted = await this.users.deleteById(id);
    if (!deleted) throw new NotFoundError('User');
  }

  public async assignRoles(userId: string, roleIds: string[]): Promise<UserResponse> {
    await this.roleService.resolveRoles(roleIds);
    const user = await this.users.assignRoles(userId, roleIds);
    if (!user) throw new NotFoundError('User');
    return serializeUser(user);
  }
}
