import { NextResponse } from "next/server";
import { ZodError } from "zod";
import type { ApiResponse, ApiErrorResponse, FieldError, ApiMeta } from "@/server/api/types";
import {
  ERR_VALIDATION,
  ERR_INTERNAL,
  ERR_UNAUTHORIZED,
  ERR_FORBIDDEN,
  ERR_NOT_FOUND,
  ERR_RATE_LIMITED,
  getErrorMessage,
} from "@/constants/errors";
import {
  AppError,
  ValidationError as ServerValidationError,
} from "@/server/api/errors";

// Re-export server-side error classes and rate limiting from the canonical location
export {
  AppError,
  ValidationError,
  AuthenticationError,
  AuthorizationError,
  NotFoundError,
  RateLimitError,
  ConflictError,
  BadRequestError,
  toApiResponse,
} from "@/server/api/errors";

export {
  rateLimit,
  getRateLimitHeaders,
  clearRateLimit,
  clearAllRateLimits,
} from "@/server/api/rate-limit";

// ---- API Response Helpers ----

/**
 * Create a standardized success API response.
 */
export function createApiResponse<T>(
  data: T,
  meta?: ApiMeta,
  message?: string
): ApiResponse<T> {
  return {
    success: true,
    data,
    ...(meta && { meta }),
    ...(message && { message }),
  };
}

/**
 * Create a paginated API response.
 */
export function createPaginatedResponse<T>(
  items: T[],
  pagination: {
    page: number;
    pageSize: number;
    total: number;
  }
): ApiResponse<T[]> {
  const totalPages = Math.ceil(pagination.total / pagination.pageSize);
  return createApiResponse(items, {
    page: pagination.page,
    pageSize: pagination.pageSize,
    total: pagination.total,
    totalPages,
    hasMore: pagination.page < totalPages,
  });
}

/**
 * Create a standardized error API response.
 */
export function createApiError(
  code: string,
  message?: string,
  details?: FieldError[]
): ApiErrorResponse {
  return {
    success: false,
    error: {
      code,
      message: message ?? getErrorMessage(code),
      ...(details && { details }),
    },
  };
}

/**
 * Handle API errors and return appropriate responses.
 * Maps different error types to standardized error responses.
 * Uses the canonical AppError from @/server/api/errors.
 */
export function handleApiError(error: unknown): NextResponse<ApiErrorResponse> {
  // Zod validation errors
  if (error instanceof ZodError) {
    const fieldErrors: FieldError[] = error.errors.map((err) => ({
      field: err.path.join("."),
      message: err.message,
    }));

    return NextResponse.json(
      createApiError(ERR_VALIDATION, "Validation error", fieldErrors),
      { status: 400 }
    );
  }

  // Custom application errors (using canonical server-side AppError)
  if (error instanceof AppError) {
    // Convert ServerValidationError details from Record<string, string[]> to FieldError[]
    let fieldErrors: FieldError[] | undefined;
    if (error instanceof ServerValidationError && error.details) {
      fieldErrors = Object.entries(error.details).flatMap(([field, messages]) =>
        messages.map((msg: string) => ({ field, message: msg }))
      );
    }

    return NextResponse.json(
      createApiError(error.code, error.message, fieldErrors),
      { status: error.statusCode }
    );
  }

  // NextAuth authentication errors
  if (error instanceof Error && error.name === "AuthenticationError") {
    return NextResponse.json(
      createApiError(ERR_UNAUTHORIZED, error.message),
      { status: 401 }
    );
  }

  // NextAuth authorization errors
  if (error instanceof Error && error.name === "AuthorizationError") {
    return NextResponse.json(
      createApiError(ERR_FORBIDDEN, error.message),
      { status: 403 }
    );
  }

  // Not found errors
  if (error instanceof Error && error.name === "NotFoundError") {
    return NextResponse.json(
      createApiError(ERR_NOT_FOUND, error.message),
      { status: 404 }
    );
  }

  // Rate limit errors
  if (error instanceof Error && error.name === "RateLimitError") {
    return NextResponse.json(
      createApiError(ERR_RATE_LIMITED, error.message),
      { status: 429 }
    );
  }

  // Generic errors
  if (error instanceof Error) {
    // Don't expose internal error details in production
    const message =
      process.env.NODE_ENV === "production"
        ? getErrorMessage(ERR_INTERNAL)
        : error.message;

    return NextResponse.json(createApiError(ERR_INTERNAL, message), {
      status: 500,
    });
  }

  // Unknown errors
  return NextResponse.json(
    createApiError(ERR_INTERNAL, getErrorMessage(ERR_INTERNAL)),
    { status: 500 }
  );
}
