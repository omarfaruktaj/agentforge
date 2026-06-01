// ---- Error Codes ----

// General Errors (1xxx)
export const ERR_UNKNOWN = "ERR_UNKNOWN";
export const ERR_INTERNAL = "ERR_INTERNAL";
export const ERR_SERVICE_UNAVAILABLE = "ERR_SERVICE_UNAVAILABLE";
export const ERR_RATE_LIMITED = "ERR_RATE_LIMITED";
export const ERR_MAINTENANCE = "ERR_MAINTENANCE";

// Validation Errors (2xxx)
export const ERR_VALIDATION = "ERR_VALIDATION";
export const ERR_INVALID_INPUT = "ERR_INVALID_INPUT";
export const ERR_MISSING_FIELD = "ERR_MISSING_FIELD";
export const ERR_INVALID_FORMAT = "ERR_INVALID_FORMAT";
export const ERR_INVALID_EMAIL = "ERR_INVALID_EMAIL";
export const ERR_INVALID_PASSWORD = "ERR_INVALID_PASSWORD";
export const ERR_PASSWORD_MISMATCH = "ERR_PASSWORD_MISMATCH";
export const ERR_FIELD_TOO_LONG = "ERR_FIELD_TOO_LONG";
export const ERR_FIELD_TOO_SHORT = "ERR_FIELD_TOO_SHORT";

// Authentication Errors (3xxx)
export const ERR_UNAUTHORIZED = "ERR_UNAUTHORIZED";
export const ERR_INVALID_CREDENTIALS = "ERR_INVALID_CREDENTIALS";
export const ERR_TOKEN_EXPIRED = "ERR_TOKEN_EXPIRED";
export const ERR_TOKEN_INVALID = "ERR_TOKEN_INVALID";
export const ERR_SESSION_EXPIRED = "ERR_SESSION_EXPIRED";
export const ERR_ACCOUNT_LOCKED = "ERR_ACCOUNT_LOCKED";
export const ERR_ACCOUNT_SUSPENDED = "ERR_ACCOUNT_SUSPENDED";
export const ERR_EMAIL_NOT_VERIFIED = "ERR_EMAIL_NOT_VERIFIED";
export const ERR_TWO_FACTOR_REQUIRED = "ERR_TWO_FACTOR_REQUIRED";
export const ERR_TWO_FACTOR_INVALID = "ERR_TWO_FACTOR_INVALID";

// Authorization Errors (4xxx)
export const ERR_FORBIDDEN = "ERR_FORBIDDEN";
export const ERR_INSUFFICIENT_PERMISSIONS = "ERR_INSUFFICIENT_PERMISSIONS";
export const ERR_ROLE_NOT_ALLOWED = "ERR_ROLE_NOT_ALLOWED";
export const ERR_RESOURCE_ACCESS_DENIED = "ERR_RESOURCE_ACCESS_DENIED";

// Resource Errors (5xxx)
export const ERR_NOT_FOUND = "ERR_NOT_FOUND";
export const ERR_USER_NOT_FOUND = "ERR_USER_NOT_FOUND";
export const ERR_PROJECT_NOT_FOUND = "ERR_PROJECT_NOT_FOUND";
export const ERR_RESOURCE_NOT_FOUND = "ERR_RESOURCE_NOT_FOUND";
export const ERR_CONVERSATION_NOT_FOUND = "ERR_CONVERSATION_NOT_FOUND";

// Conflict Errors (6xxx)
export const ERR_CONFLICT = "ERR_CONFLICT";
export const ERR_EMAIL_ALREADY_EXISTS = "ERR_EMAIL_ALREADY_EXISTS";
export const ERR_RESOURCE_ALREADY_EXISTS = "ERR_RESOURCE_ALREADY_EXISTS";
export const ERR_VERSION_CONFLICT = "ERR_VERSION_CONFLICT";

// Database Errors (7xxx)
export const ERR_DATABASE = "ERR_DATABASE";
export const ERR_DATABASE_CONNECTION = "ERR_DATABASE_CONNECTION";
export const ERR_DATABASE_QUERY = "ERR_DATABASE_QUERY";
export const ERR_DATABASE_CONSTRAINT = "ERR_DATABASE_CONSTRAINT";

// AI Provider Errors (8xxx)
export const ERR_AI_PROVIDER = "ERR_AI_PROVIDER";
export const ERR_AI_RATE_LIMITED = "ERR_AI_RATE_LIMITED";
export const ERR_AI_INVALID_MODEL = "ERR_AI_INVALID_MODEL";
export const ERR_AI_CONTENT_FILTERED = "ERR_AI_CONTENT_FILTERED";
export const ERR_AI_TIMEOUT = "ERR_AI_TIMEOUT";

// ---- Error Messages ----

export const ERROR_MESSAGES: Record<string, string> = {
  [ERR_UNKNOWN]: "An unexpected error occurred",
  [ERR_INTERNAL]: "Internal server error",
  [ERR_SERVICE_UNAVAILABLE]: "Service is temporarily unavailable",
  [ERR_RATE_LIMITED]: "Too many requests. Please try again later",
  [ERR_MAINTENANCE]: "System is under maintenance",

  [ERR_VALIDATION]: "Validation error",
  [ERR_INVALID_INPUT]: "Invalid input provided",
  [ERR_MISSING_FIELD]: "Required field is missing",
  [ERR_INVALID_FORMAT]: "Invalid format",
  [ERR_INVALID_EMAIL]: "Invalid email address",
  [ERR_INVALID_PASSWORD]: "Invalid password",
  [ERR_PASSWORD_MISMATCH]: "Passwords do not match",
  [ERR_FIELD_TOO_LONG]: "Field exceeds maximum length",
  [ERR_FIELD_TOO_SHORT]: "Field is too short",

  [ERR_UNAUTHORIZED]: "Authentication required",
  [ERR_INVALID_CREDENTIALS]: "Invalid email or password",
  [ERR_TOKEN_EXPIRED]: "Session has expired. Please sign in again",
  [ERR_TOKEN_INVALID]: "Invalid authentication token",
  [ERR_SESSION_EXPIRED]: "Session has expired. Please sign in again",
  [ERR_ACCOUNT_LOCKED]: "Account is temporarily locked due to too many failed attempts",
  [ERR_ACCOUNT_SUSPENDED]: "Account has been suspended",
  [ERR_EMAIL_NOT_VERIFIED]: "Email address has not been verified",
  [ERR_TWO_FACTOR_REQUIRED]: "Two-factor authentication is required",
  [ERR_TWO_FACTOR_INVALID]: "Invalid two-factor authentication code",

  [ERR_FORBIDDEN]: "You do not have permission to perform this action",
  [ERR_INSUFFICIENT_PERMISSIONS]: "Insufficient permissions",
  [ERR_ROLE_NOT_ALLOWED]: "Your role does not allow this action",
  [ERR_RESOURCE_ACCESS_DENIED]: "Access to this resource is denied",

  [ERR_NOT_FOUND]: "Resource not found",
  [ERR_USER_NOT_FOUND]: "User not found",
  [ERR_PROJECT_NOT_FOUND]: "Project not found",
  [ERR_RESOURCE_NOT_FOUND]: "Requested resource was not found",
  [ERR_CONVERSATION_NOT_FOUND]: "Conversation not found",

  [ERR_CONFLICT]: "Resource conflict",
  [ERR_EMAIL_ALREADY_EXISTS]: "An account with this email already exists",
  [ERR_RESOURCE_ALREADY_EXISTS]: "This resource already exists",
  [ERR_VERSION_CONFLICT]: "Resource was modified by another user",

  [ERR_DATABASE]: "Database error",
  [ERR_DATABASE_CONNECTION]: "Unable to connect to database",
  [ERR_DATABASE_QUERY]: "Database query failed",
  [ERR_DATABASE_CONSTRAINT]: "Database constraint violation",

  [ERR_AI_PROVIDER]: "AI provider error",
  [ERR_AI_RATE_LIMITED]: "AI provider rate limit exceeded",
  [ERR_AI_INVALID_MODEL]: "Invalid AI model specified",
  [ERR_AI_CONTENT_FILTERED]: "Content was filtered by AI safety system",
  [ERR_AI_TIMEOUT]: "AI request timed out",
} as const;

// ---- HTTP Status Code Mappings ----

export const ERROR_STATUS_MAP: Record<string, number> = {
  [ERR_UNKNOWN]: 500,
  [ERR_INTERNAL]: 500,
  [ERR_SERVICE_UNAVAILABLE]: 503,
  [ERR_RATE_LIMITED]: 429,
  [ERR_MAINTENANCE]: 503,

  [ERR_VALIDATION]: 400,
  [ERR_INVALID_INPUT]: 400,
  [ERR_MISSING_FIELD]: 400,
  [ERR_INVALID_FORMAT]: 400,
  [ERR_INVALID_EMAIL]: 400,
  [ERR_INVALID_PASSWORD]: 400,
  [ERR_PASSWORD_MISMATCH]: 400,

  [ERR_UNAUTHORIZED]: 401,
  [ERR_INVALID_CREDENTIALS]: 401,
  [ERR_TOKEN_EXPIRED]: 401,
  [ERR_TOKEN_INVALID]: 401,
  [ERR_SESSION_EXPIRED]: 401,
  [ERR_ACCOUNT_LOCKED]: 423,
  [ERR_ACCOUNT_SUSPENDED]: 403,
  [ERR_EMAIL_NOT_VERIFIED]: 403,
  [ERR_TWO_FACTOR_REQUIRED]: 401,
  [ERR_TWO_FACTOR_INVALID]: 401,

  [ERR_FORBIDDEN]: 403,
  [ERR_INSUFFICIENT_PERMISSIONS]: 403,
  [ERR_ROLE_NOT_ALLOWED]: 403,
  [ERR_RESOURCE_ACCESS_DENIED]: 403,

  [ERR_NOT_FOUND]: 404,
  [ERR_USER_NOT_FOUND]: 404,
  [ERR_PROJECT_NOT_FOUND]: 404,
  [ERR_RESOURCE_NOT_FOUND]: 404,
  [ERR_CONVERSATION_NOT_FOUND]: 404,

  [ERR_CONFLICT]: 409,
  [ERR_EMAIL_ALREADY_EXISTS]: 409,
  [ERR_RESOURCE_ALREADY_EXISTS]: 409,
  [ERR_VERSION_CONFLICT]: 409,

  [ERR_DATABASE]: 500,
  [ERR_DATABASE_CONNECTION]: 503,
  [ERR_DATABASE_QUERY]: 500,
  [ERR_DATABASE_CONSTRAINT]: 409,

  [ERR_AI_PROVIDER]: 502,
  [ERR_AI_RATE_LIMITED]: 502,
  [ERR_AI_INVALID_MODEL]: 400,
  [ERR_AI_CONTENT_FILTERED]: 422,
  [ERR_AI_TIMEOUT]: 504,
} as const;

// ---- Helper ----

export function getErrorMessage(code: string): string {
  return ERROR_MESSAGES[code] ?? ERROR_MESSAGES[ERR_UNKNOWN];
}

export function getErrorStatus(code: string): number {
  return ERROR_STATUS_MAP[code] ?? 500;
}
