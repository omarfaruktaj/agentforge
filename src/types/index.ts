// ============================================================================
// Core Type Definitions for AgentForge
// ============================================================================

// ---- API Response Types (re-exported from server API types) ----

export type { ApiResponse, PaginatedResponse, PaginationParams } from "@/server/api/types";
export type { ApiErrorResponse, ApiMeta, FieldError, ApiResult, PaginationInfo, CursorPaginationParams, CursorPaginatedResponse } from "@/server/api/types";

// ---- Sort & Filter Types ----

export type SortDirection = "asc" | "desc";

export interface SortParams {
  sortBy: string;
  sortDirection: SortDirection;
}

export interface FilterParams {
  search?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface QueryParams extends Partial<PaginationParams>, Partial<SortParams>, Partial<FilterParams> {}

// ---- User Types ----

export type UserRole = "SUPER_ADMIN" | "ADMIN" | "MANAGER" | "USER" | "VIEWER";

export type AccountStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED" | "PENDING";

export interface User {
  id: string;
  email: string;
  name: string;
  image?: string | null;
  role: UserRole;
  status: AccountStatus;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserWithPermissions extends User {
  permissions: Permission[];
}

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface UpdateUserInput {
  name?: string;
  email?: string;
  image?: string;
  role?: UserRole;
  status?: AccountStatus;
}

export interface SafeUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: UserRole;
  status: AccountStatus;
}

// ---- Role & Permission Types (re-exported from permissions module) ----

export type { Permission, PermissionResource } from "@/features/auth/permissions/permissions";

// ---- Audit Types ----

export type AuditAction =
  | "user.login"
  | "user.logout"
  | "user.create"
  | "user.update"
  | "user.delete"
  | "project.create"
  | "project.update"
  | "project.delete"
  | "settings.update"
  | "ai.prompt"
  | "ai.response"
  | "admin.action";

export interface AuditLog {
  id: string;
  action: AuditAction;
  userId: string;
  user?: Pick<User, "id" | "name" | "email">;
  resource: string;
  resourceId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
}

export interface AuditLogFilter {
  action?: AuditAction;
  userId?: string;
  resource?: string;
  dateFrom?: string;
  dateTo?: string;
}

// ---- AI Chat Types (API-level) ----

export type MessageRole = "system" | "user" | "assistant" | "tool";

export interface ApiChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
  metadata?: Record<string, unknown>;
}

export interface ApiChatConversation {
  id: string;
  title: string;
  userId: string;
  messages: ApiChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface ApiChatInput {
  message: string;
  conversationId?: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface ApiChatStreamChunk {
  type: "content" | "tool_call" | "error" | "done";
  content?: string;
  toolCall?: {
    name: string;
    args: Record<string, unknown>;
  };
  error?: string;
}

// ---- Project Types ----

export type ProjectStatus = "PLANNING" | "ACTIVE" | "ON_HOLD" | "COMPLETED" | "ARCHIVED";

export interface Project {
  id: string;
  name: string;
  description?: string;
  status: ProjectStatus;
  ownerId: string;
  members: ProjectMember[];
  createdAt: string;
  updatedAt: string;
}

export interface ProjectMember {
  userId: string;
  user: Pick<User, "id" | "name" | "email" | "image">;
  role: "owner" | "admin" | "member" | "viewer";
  joinedAt: string;
}

// ---- Notification Types ----

export type NotificationType = "info" | "success" | "warning" | "error";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  userId: string;
  link?: string;
  createdAt: string;
}

// ---- Loading State Types ----

export type LoadingState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

export type MutationState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

// ---- Utility Types ----

export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type OptionalFields<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// Keys of T that are of type string
export type StringKeys<T> = Extract<keyof T, string>;

// Make specific keys required
export type WithRequired<T, K extends keyof T> = T & Required<Pick<T, K>>;
