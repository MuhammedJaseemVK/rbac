import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UnauthorizedError } from '../../common/errors/app-error.js';
import { env } from '../../config/env.js';
import { UserRepository } from '../users/user.repository.js';
import type { UserResponse } from '../users/user.types.js';
import type { AuthenticatedUser } from './auth.types.js';

export class AuthService {
  public constructor(private readonly users: UserRepository) {}

  public async login(
    email: string,
    password: string,
  ): Promise<{ token: string; user: UserResponse }> {
    const user = await this.users.findByEmailWithPassword(email);
    
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const permissions = user.roles.flatMap((role) => role.permissions);
    const token = jwt.sign({ permissions }, env.jwtSecret, {
      subject: user._id.toString(),
      expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn'],
    });

    return {
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        roles: user.roles.map((role) => ({
          id: role._id.toString(),
          name: role.name,
          permissions: role.permissions,
        })),
      },
    };
  }

  public verify(token: string): AuthenticatedUser {
    try {
      const payload = jwt.verify(token, env.jwtSecret);
      
      if (typeof payload === 'string' || !payload.sub || !Array.isArray(payload.permissions))
        throw new Error('Invalid payload');
      
      return { userId: payload.sub, permissions: payload.permissions } as AuthenticatedUser;
    } catch {
      throw new UnauthorizedError('Your session is invalid or has expired');
    }
  }
}
