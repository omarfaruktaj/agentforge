// Utility re-exports for convenient imports

export { cn } from "./cn";

export {
  formatDate,
  formatRelativeTime,
  formatDateTime,
  formatTime,
  formatNumber,
  formatCurrency,
  formatPercentage,
  formatCompactNumber,
  formatFileSize,
  capitalize,
  toTitleCase,
  toSlug,
  truncate,
  maskEmail,
  maskPhone,
  formatDuration,
  classNames,
} from "./format";

export {
  sanitizeString,
  sanitizeHtml,
  normalizeForSearch,
  simpleHash,
  generateRandomString,
  generateShortId,
  isSafeUrl,
  stripDangerousProps,
  calculatePasswordStrength,
  getPasswordStrengthLabel,
  getPasswordStrengthColor,
} from "./security";

export {
  createApiResponse,
  createPaginatedResponse,
  createApiError,
  handleApiError,
  AppError,
  ValidationError,
  AuthenticationError,
  AuthorizationError,
  NotFoundError,
  RateLimitError,
  checkRateLimit,
} from "./api";

export {
  validateData,
  validateOrThrow,
  isValidEmail,
  isValidPassword,
  isValidUrl,
  isValidSlug,
  isValidUsername,
  isNonEmptyString,
  isPositiveInteger,
  isInRange,
  isLengthValid,
  validateFile,
  fieldsMatch,
  validateWhen,
} from "./validation";
