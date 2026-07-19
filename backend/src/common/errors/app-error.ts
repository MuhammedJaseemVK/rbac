export class AppError extends Error {
  public readonly isOperational = true;

  public constructor(
    message: string,
    public readonly statusCode: number,
    public readonly code: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = new.target.name;
  }
}

export class UnauthorizedError extends AppError {
  public constructor(message = 'Authentication is required') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

export class ForbiddenError extends AppError {
  public constructor(message = 'You do not have permission to perform this action') {
    super(message, 403, 'FORBIDDEN');
  }
}

export class NotFoundError extends AppError {
  public constructor(resource: string) {
    super(`${resource} was not found`, 404, 'NOT_FOUND');
  }
}

export class ConflictError extends AppError {
  public constructor(message: string) {
    super(message, 409, 'CONFLICT');
  }
}
