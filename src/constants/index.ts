import type { UserRole, AccountStatus, ProjectStatus, NotificationType, AuditAction } from "@/types";

// ---- Roles ----

export const ROLES: Record<string, UserRole> = {
  SUPER_ADMIN: "SUPER_ADMIN",
  ADMIN: "ADMIN",
  MANAGER: "MANAGER",
  USER: "USER",
  VIEWER: "VIEWER",
} as const;

export const ROLE_LABELS: Record<UserRole, string> = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Admin",
  MANAGER: "Manager",
  USER: "User",
  VIEWER: "Viewer",
} as const;

export const ROLE_HIERARCHY: UserRole[] = [
  "SUPER_ADMIN",
  "ADMIN",
  "MANAGER",
  "USER",
  "VIEWER",
] as const;

// ---- Permissions ----
// PERMISSIONS and ROLE_PERMISSIONS have been moved to the canonical location:
// @/features/auth/permissions
// Re-export for backward compatibility
export { PERMISSIONS } from "@/features/auth/permissions/permissions";
export { ROLE_PERMISSIONS } from "@/features/auth/permissions/policies";

// ---- Account Status ----

export const ACCOUNT_STATUSES: Record<string, AccountStatus> = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  SUSPENDED: "SUSPENDED",
  PENDING: "PENDING",
} as const;

export const ACCOUNT_STATUS_LABELS: Record<AccountStatus, string> = {
  ACTIVE: "Active",
  INACTIVE: "Inactive",
  SUSPENDED: "Suspended",
  PENDING: "Pending",
} as const;

export const ACCOUNT_STATUS_COLORS: Record<AccountStatus, string> = {
  ACTIVE: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  INACTIVE: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
  SUSPENDED: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  PENDING: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
} as const;

// ---- Project Status ----

export const PROJECT_STATUSES: Record<string, ProjectStatus> = {
  PLANNING: "PLANNING",
  ACTIVE: "ACTIVE",
  ON_HOLD: "ON_HOLD",
  COMPLETED: "COMPLETED",
  ARCHIVED: "ARCHIVED",
} as const;

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  PLANNING: "Planning",
  ACTIVE: "Active",
  ON_HOLD: "On Hold",
  COMPLETED: "Completed",
  ARCHIVED: "Archived",
} as const;

export const PROJECT_STATUS_COLORS: Record<ProjectStatus, string> = {
  PLANNING: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  ACTIVE: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  ON_HOLD: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  COMPLETED: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  ARCHIVED: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
} as const;

// ---- Notification Types ----

export const NOTIFICATION_TYPES: Record<string, NotificationType> = {
  INFO: "info",
  SUCCESS: "success",
  WARNING: "warning",
  ERROR: "error",
} as const;

// ---- Audit Actions ----

export const AUDIT_ACTIONS: Record<string, AuditAction> = {
  USER_LOGIN: "user.login",
  USER_LOGOUT: "user.logout",
  USER_CREATE: "user.create",
  USER_UPDATE: "user.update",
  USER_DELETE: "user.delete",
  PROJECT_CREATE: "project.create",
  PROJECT_UPDATE: "project.update",
  PROJECT_DELETE: "project.delete",
  SETTINGS_UPDATE: "settings.update",
  AI_PROMPT: "ai.prompt",
  AI_RESPONSE: "ai.response",
  ADMIN_ACTION: "admin.action",
} as const;

// ---- Pagination ----

export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 100;
export const MIN_PAGE = 1;

// ---- General ----

export const APP_NAME = "AgentForge";
export const APP_DESCRIPTION = "Ultimate AI-Native Enterprise Next.js Starter Template";
export const MAX_NAME_LENGTH = 100;
export const MAX_DESCRIPTION_LENGTH = 1000;
export const MAX_EMAIL_LENGTH = 255;
export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 128;
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"] as const;
