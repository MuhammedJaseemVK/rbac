import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import { errorHandler, notFoundHandler } from './common/middleware/error-handler.js';
import { env } from './config/env.js';
import { AuthController } from './features/auth/auth.controller.js';
import { createAuthRouter } from './features/auth/auth.routes.js';
import { AuthService } from './features/auth/auth.service.js';
import { RoleController } from './features/roles/role.controller.js';
import { RoleRepository } from './features/roles/role.repository.js';
import { RoleService } from './features/roles/role.service.js';
import { UserController } from './features/users/user.controller.js';
import { UserRepository } from './features/users/user.repository.js';
import {
  createMeRouter,
  createRoleRouter,
  createUserRouter,
} from './features/users/user.routes.js';
import { UserService } from './features/users/user.service.js';
import { swaggerSpec } from './infrastructure/swagger.js';

export const createApp = (): express.Express => {
  const users = new UserRepository();
  const roleService = new RoleService(new RoleRepository());
  const userService = new UserService(users, roleService);
  const authService = new AuthService(users);
  const userController = new UserController(userService);
  const authController = new AuthController(authService);
  const roleController = new RoleController(roleService);
  const app = express();
  app.set('trust proxy', 1);
  app.use(helmet());
  app.use(cors({ origin: env.clientOrigin, credentials: true }));
  app.use(express.json({ limit: '20kb' }));
  app.use(cookieParser());
  app.use(morgan('combined'));
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  const loginRateLimiter = rateLimit({
    windowMs: 15 * 60_000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use('/api/v1/auth', createAuthRouter(authController, loginRateLimiter));
  app.use('/api/v1/users', createUserRouter(userController, authService));
  app.use('/api/v1/roles', createRoleRouter(userController, roleController, authService));
  app.use('/api/v1/me', createMeRouter(userController, authService));
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
};
