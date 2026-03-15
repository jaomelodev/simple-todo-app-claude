export class AppError extends Error {
  public readonly status_code: number;

  constructor(message: string, status_code: number) {
    super(message);
    this.name = this.constructor.name;
    this.status_code = status_code;
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Resource not found") {
    super(message, 404);
  }
}

export class ValidationError extends AppError {
  constructor(message = "Validation failed") {
    super(message, 400);
  }
}

export class ConflictError extends AppError {
  constructor(message = "Resource already exists") {
    super(message, 409);
  }
}
