import { Router, type RequestHandler } from 'express';
import { body } from 'express-validator';
import { asyncHandler } from '../../common/utils/async-handler.js';
import { validate } from '../../common/middleware/validate.js';
import { AuthController } from './auth.controller.js';

export const createAuthRouter = (
  controller: AuthController,
  loginRateLimiter: RequestHandler,
): Router => {
  const router = Router();
  router.post(
    '/login',
    loginRateLimiter,
    [body('email').isEmail().normalizeEmail(), body('password').isString().notEmpty(), validate],
    asyncHandler(controller.login),
  );
  router.post('/logout', asyncHandler(controller.logout));
  return router;
};
