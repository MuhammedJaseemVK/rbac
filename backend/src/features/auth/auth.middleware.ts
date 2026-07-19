import type { RequestHandler } from 'express';
import { ForbiddenError, UnauthorizedError } from '../../common/errors/app-error.js';
import type { Permission } from '../roles/role.types.js';
import { AuthService } from './auth.service.js';

export const requireAuth =
  (authService: AuthService): RequestHandler =>
  (request, _response, next) => {
    const token = request.cookies?.accessToken;
    if (!token || typeof token !== 'string') return next(new UnauthorizedError());
    try {
      request.auth = authService.verify(token);
      next();
    } catch (error) {
      next(error);
    }
  };

export const requirePermission =
  (permission: Permission): RequestHandler =>
  (request, _response, next) => {
    if (!request.auth?.permissions.includes(permission)) return next(new ForbiddenError());
    next();
  };
