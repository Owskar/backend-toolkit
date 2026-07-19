export interface ApiResponse<T = unknown> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
  errors?: unknown;
  timestamp: string;
}

export interface PaginationResult {
  page: number;
  limit: number;
  offset: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult<T = unknown> {
  success: boolean;
  data: T | null;
  errors: ValidationError[] | null;
}

export interface Logger {
  level: string;
  fatal: (...args: unknown[]) => void;
  error: (...args: unknown[]) => void;
  warn: (...args: unknown[]) => void;
  info: (...args: unknown[]) => void;
  debug: (...args: unknown[]) => void;
  trace: (...args: unknown[]) => void;
}
