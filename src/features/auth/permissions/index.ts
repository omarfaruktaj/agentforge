// Canonical permissions module barrel export
// This is the single source of truth for roles and permissions in the application.

export { ROLES, ROLE_LABELS, ROLE_HIERARCHY } from "./roles";
export type { Role } from "./roles";

export {
  PERMISSIONS,
  PERMISSION_LABELS,
  RESOURCE_PERMISSIONS,
} from "./permissions";
export type { Permission, PermissionResource } from "./permissions";

export {
  ROLE_PERMISSIONS,
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  isRoleAtLeast,
  getRolePermissions,
  isSuperAdmin,
  isAdmin,
} from "./policies";

export {
  withAuth,
  withPermission,
  withRole,
  withAnyPermission,
  withAllPermissions,
} from "./guards";
