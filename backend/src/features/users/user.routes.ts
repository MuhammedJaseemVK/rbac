import { Router } from 'express';
import { body, param } from 'express-validator';
import { asyncHandler } from '../../common/utils/async-handler.js';
import { validate } from '../../common/middleware/validate.js';
import type { AuthService } from '../auth/auth.service.js';
import { requireAuth, requirePermission } from '../auth/auth.middleware.js';
import type { RoleController } from '../roles/role.controller.js';
import { UserController } from './user.controller.js';

const objectId = /^[a-fA-F0-9]{24}$/;
export const createUserRouter = (controller: UserController, auth: AuthService): Router => {
  const router = Router();
  router.use(requireAuth(auth));
  router.get('/', requirePermission('users:read'), asyncHandler(controller.list));
  router.post(
    '/',
    requirePermission('users:create'),
    [
      body('name').trim().isLength({ min: 2, max: 100 }),
      body('email').isEmail().normalizeEmail(),
      body('password').isStrongPassword({
        minLength: 12,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1,
      }),
      body('roleId').matches(objectId),
      validate,
    ],
    asyncHandler(controller.create),
  );
  router.delete(
    '/:id',
    requirePermission('users:delete'),
    [param('id').matches(objectId), validate],
    asyncHandler(controller.delete),
  );
  return router;
};

export const createMeRouter = (controller: UserController, auth: AuthService): Router => {
  const router = Router();
  router.use(requireAuth(auth));
  router.get('/', asyncHandler(controller.me));
  router.get('/permissions', asyncHandler(controller.permissions));
  return router;
};

export const createRoleRouter = (
  controller: UserController,
  roleController: RoleController,
  auth: AuthService,
): Router => {
  const router = Router();
  router.use(requireAuth(auth));
  router.get('/', requirePermission('users:read'), asyncHandler(roleController.list));
  router.post(
    '/assign',
    requirePermission('roles:assign'),
    [
      body('userId').matches(objectId),
      body('roleId').matches(objectId),
      validate,
    ],
    asyncHandler(controller.assignRoles),
  );
  return router;
};
