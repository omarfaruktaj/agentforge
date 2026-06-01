import { z } from "zod";
import { EMAIL_REGEX, PASSWORD_REGEX, SLUG_REGEX, USERNAME_REGEX, URL_REGEX } from "@/constants/regex";

// ---- Validation Helpers ----

/**
 * Validate data against a Zod schema and return typed result or error.
 */
export function validateData<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: z.ZodError } {
  const result = schema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data };
  }
  return { success: false, errors: result.error };
}

/**
 * Validate and return data, throwing on failure.
 */
export function validateOrThrow<T>(schema: z.ZodSchema<T>, data: unknown): T {
  return schema.parse(data);
}

// ---- Field Validators ----

/**
 * Check if a string is a valid email.
 */
export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email);
}

/**
 * Check if a string is a valid password (meets strength requirements).
 */
export function isValidPassword(password: string): boolean {
  return PASSWORD_REGEX.test(password);
}

/**
 * Check if a string is a valid URL.
 */
export function isValidUrl(url: string): boolean {
  return URL_REGEX.test(url);
}

/**
 * Check if a string is a valid slug.
 */
export function isValidSlug(slug: string): boolean {
  return SLUG_REGEX.test(slug);
}

/**
 * Check if a string is a valid username.
 */
export function isValidUsername(username: string): boolean {
  return USERNAME_REGEX.test(username);
}

/**
 * Check if a value is a non-empty string.
 */
export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

/**
 * Check if a value is a positive integer.
 */
export function isPositiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value > 0;
}

/**
 * Check if a value is within a numeric range.
 */
export function isInRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max;
}

/**
 * Check if a string length is within limits.
 */
export function isLengthValid(
  value: string,
  minLength: number,
  maxLength: number
): boolean {
  return value.length >= minLength && value.length <= maxLength;
}

// ---- File Validation ----

const DEFAULT_ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "application/pdf",
  "text/csv",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];

const DEFAULT_MAX_SIZE = 10 * 1024 * 1024; // 10MB

/**
 * Validate a file for upload.
 */
export function validateFile(
  file: File,
  options: {
    allowedTypes?: string[];
    maxSize?: number;
    minWidth?: number;
    minHeight?: number;
  } = {}
): { valid: boolean; error?: string } {
  const {
    allowedTypes = DEFAULT_ALLOWED_TYPES,
    maxSize = DEFAULT_MAX_SIZE,
  } = options;

  if (!allowedTypes.includes(file.type)) {
    const allowedExtensions = allowedTypes
      .map((type) => {
        const parts = type.split("/");
        return `.${parts[1]}`;
      })
      .join(", ");
    return {
      valid: false,
      error: `File type not allowed. Allowed types: ${allowedExtensions}`,
    };
  }

  if (file.size > maxSize) {
    const maxMB = (maxSize / (1024 * 1024)).toFixed(1);
    return {
      valid: false,
      error: `File size exceeds the limit of ${maxMB}MB`,
    };
  }

  return { valid: true };
}

// ---- Form Validation Helpers ----

/**
 * Create a validation rule that checks if two fields match.
 */
export function fieldsMatch(
  field1Name: string,
  field2Name: string,
  message: string = "Fields do not match"
) {
  return {
    validate: (value: string, formValues: Record<string, string>) =>
      value === formValues[field1Name] || message,
  };
}

/**
 * Create a conditional validation rule.
 */
export function validateWhen(
  condition: (value: unknown, formValues: Record<string, unknown>) => boolean,
  rule: (value: unknown) => string | true
) {
  return {
    validate: (value: unknown, formValues: Record<string, unknown>) => {
      if (condition(value, formValues)) {
        return rule(value);
      }
      return true;
    },
  };
}
