// ---- Common Regex Patterns ----

// Email validation (RFC 5322 compliant subset)
export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Password: at least 8 chars, one uppercase, one lowercase, one number
export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

// Strong password: at least 8 chars, uppercase, lowercase, number, special char
export const STRONG_PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// UUID v4
export const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Alphanumeric with spaces
export const ALPHANUMERIC_WITH_SPACES_REGEX = /^[a-zA-Z0-9\s]+$/;

// Alphanumeric only (no spaces)
export const ALPHANUMERIC_REGEX = /^[a-zA-Z0-9]+$/;

// Slug (lowercase alphanumeric with hyphens)
export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// URL validation
export const URL_REGEX = /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&/=]*)$/;

// Phone number (international)
export const PHONE_REGEX = /^\+?[1-9]\d{1,14}$/;

// Hex color
export const HEX_COLOR_REGEX = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;

// Date (ISO 8601)
export const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d{3})?(Z|[+-]\d{2}:\d{2})?)?$/;

// Time (HH:MM)
export const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

// IPv4 address
export const IPV4_REGEX = /^(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)$/;

// IPv6 address (simplified)
export const IPV6_REGEX = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;

// Semver version
export const SEMVER_REGEX = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;

// Credit card number (basic check)
export const CREDIT_CARD_REGEX = /^[0-9]{13,19}$/;

// Postal code (US)
export const US_POSTAL_CODE_REGEX = /^\d{5}(-\d{4})?$/;

// Username: alphanumeric, underscores, 3-30 chars
export const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,30}$/;

// MongoDB ObjectId
export const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

// HTML tags (for sanitization)
export const HTML_TAG_REGEX = /<[^>]*>/g;

// Multiple spaces (for normalization)
export const MULTIPLE_SPACES_REGEX = /\s+/g;

// Leading/trailing whitespace
export const WHITESPACE_REGEX = /^\s+|\s+$/g;

// Non-alphanumeric characters (for slug generation)
export const NON_ALPHANUMERIC_REGEX = /[^a-zA-Z0-9]+/g;
