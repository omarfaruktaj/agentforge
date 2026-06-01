// Permissions
export { ROLES, ROLE_LABELS, ROLE_HIERARCHY } from "./permissions/roles";
export type { Role } from "./permissions/roles";

export {
  PERMISSIONS,
  PERMISSION_LABELS,
  RESOURCE_PERMISSIONS,
} from "./permissions/permissions";
export type {
  Permission,
  PermissionResource,
} from "./permissions/permissions";

export {
  ROLE_PERMISSIONS,
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  isRoleAtLeast,
  getRolePermissions,
  isSuperAdmin,
  isAdmin,
} from "./permissions/policies";

export {
  withAuth,
  withPermission,
  withRole,
  withAnyPermission,
  withAllPermissions,
} from "./permissions/guards";

// Hooks
export { usePermissions } from "./hooks/use-permissions";

// Schemas
export {
  loginSchema,
  registerSchema,
  verifyEmailSchema,
  resetPasswordSchema,
  newPasswordSchema,
} from "./schemas/auth.schema";
export type {
  LoginInput,
  RegisterInput,
  VerifyEmailInput,
  ResetPasswordInput,
  NewPasswordInput,
} from "./schemas/auth.schema";

// Services
export {
  register,
  login,
  verifyEmail,
  resetPassword,
  updatePassword,
  handleOAuthCallback,
} from "./services/auth.service";

// Components
export { LoginForm } from "./components/login-form";
export { RegisterForm } from "./components/register-form";
export { AuthCard } from "./components/auth-card";

// Types
export type {
  AuthUser,
  AuthSession,
  AuthTokens,
  OAuthProvider,
  RegisterInput as RegisterInputType,
  LoginInput as LoginInputType,
  AuthResponse,
} from "./types";
