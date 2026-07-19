import type { RequestHandler } from 'express';
import { validationResult } from 'express-validator';
import { AppError } from '../errors/app-error.js';

export const validate: RequestHandler = (request, _response, next) => {
  const result = validationResult(request);
  if (!result.isEmpty()) {
    return next(new AppError('Validation failed', 422, 'VALIDATION_ERROR', result.array()));
  }
  next();
};
