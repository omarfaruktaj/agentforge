import { z } from "zod";
import { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE, MIN_PAGE, MAX_NAME_LENGTH, MAX_DESCRIPTION_LENGTH, MAX_EMAIL_LENGTH, MIN_PASSWORD_LENGTH, MAX_PASSWORD_LENGTH } from "@/constants";
import { EMAIL_REGEX, PASSWORD_REGEX, SLUG_REGEX, USERNAME_REGEX } from "@/constants/regex";

// ---- Pagination Schemas ----

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(MIN_PAGE).default(MIN_PAGE),
  pageSize: z.coerce.number().int().min(1).max(MAX_PAGE_SIZE).default(DEFAULT_PAGE_SIZE),
});

export const cursorPaginationSchema = z.object({
  cursor: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(MAX_PAGE_SIZE).default(DEFAULT_PAGE_SIZE),
});

// ---- Sort Schemas ----

export const sortSchema = z.object({
  sortBy: z.string().min(1).optional(),
  sortDirection: z.enum(["asc", "desc"]).default("asc"),
});

// ---- Filter Schemas ----

export const searchFilterSchema = z.object({
  search: z.string().trim().max(200).optional(),
});

export const dateRangeFilterSchema = z.object({
  dateFrom: z.string().datetime().optional(),
  dateTo: z.string().datetime().optional(),
});

export const statusFilterSchema = z.object({
  status: z.string().optional(),
});

// ---- ID Schemas ----

export const idSchema = z.string().uuid("Invalid ID format");

export const numericIdSchema = z.coerce.number().int().positive("Invalid ID");

export const slugSchema = z.string().regex(SLUG_REGEX, "Invalid slug format");

export const idsArraySchema = z.array(z.string().uuid()).min(1).max(100);

// ---- Common Field Schemas ----

export const nameSchema = z
  .string()
  .trim()
  .min(1, "Name is required")
  .max(MAX_NAME_LENGTH, `Name must be at most ${MAX_NAME_LENGTH} characters`);

export const descriptionSchema = z
  .string()
  .trim()
  .max(MAX_DESCRIPTION_LENGTH, `Description must be at most ${MAX_DESCRIPTION_LENGTH} characters`)
  .optional()
  .or(z.literal(""));

export const emailSchema = z
  .string()
  .trim()
  .max(MAX_EMAIL_LENGTH, `Email must be at most ${MAX_EMAIL_LENGTH} characters`)
  .regex(EMAIL_REGEX, "Invalid email address")
  .toLowerCase();

export const passwordSchema = z
  .string()
  .min(MIN_PASSWORD_LENGTH, `Password must be at least ${MIN_PASSWORD_LENGTH} characters`)
  .max(MAX_PASSWORD_LENGTH, `Password must be at most ${MAX_PASSWORD_LENGTH} characters`)
  .regex(PASSWORD_REGEX, "Password must contain at least one uppercase letter, one lowercase letter, and one number");

export const confirmPasswordSchema = z
  .string()
  .min(1, "Please confirm your password");

export const usernameSchema = z
  .string()
  .trim()
  .regex(USERNAME_REGEX, "Username must be 3-30 characters and contain only letters, numbers, and underscores");

export const urlSchema = z
  .string()
  .url("Invalid URL format")
  .optional()
  .or(z.literal(""));

export const imageSchema = z
  .string()
  .url("Invalid image URL")
  .optional()
  .or(z.literal(""));

// ---- Auth Schemas ----

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z
  .object({
    name: nameSchema,
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: confirmPasswordSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: passwordSchema,
    confirmPassword: confirmPasswordSchema,
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const resetPasswordSchema = z.object({
  email: emailSchema,
});

export const newPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: confirmPasswordSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// ---- Combined Query Schemas ----

export const listQuerySchema = paginationSchema.merge(sortSchema).merge(searchFilterSchema);

export const listQueryWithStatusSchema = listQuerySchema.merge(statusFilterSchema);

export const listQueryWithDateRangeSchema = listQuerySchema.merge(dateRangeFilterSchema);

// ---- Type Exports ----

export type PaginationInput = z.infer<typeof paginationSchema>;
export type CursorPaginationInput = z.infer<typeof cursorPaginationSchema>;
export type SortInput = z.infer<typeof sortSchema>;
export type ListQueryInput = z.infer<typeof listQuerySchema>;
export type ListQueryWithStatusInput = z.infer<typeof listQueryWithStatusSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type NewPasswordInput = z.infer<typeof newPasswordSchema>;
