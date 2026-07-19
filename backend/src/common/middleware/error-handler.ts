import type { ErrorRequestHandler, RequestHandler } from 'express';
import { AppError } from '../errors/app-error.js';
import { logger } from '../../infrastructure/logger.js';

export const notFoundHandler: RequestHandler = (request, _response, next) => {
  next(new AppError(`Route ${request.method} ${request.originalUrl} was not found`, 404, 'NOT_FOUND'));
};

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  const appError = error instanceof AppError
    ? error
    : new AppError('An unexpected error occurred', 500, 'INTERNAL_SERVER_ERROR');

  if (!(error instanceof AppError)) logger.error(error.message, { stack: error.stack });

  response.status(appError.statusCode).json({
    error: { code: appError.code, message: appError.message, details: appError.details },
  });
};
