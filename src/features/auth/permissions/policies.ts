import type { Role } from "./roles";
import { ROLES, ROLE_HIERARCHY } from "./roles";
import type { Permission } from "./permissions";
import { PERMISSIONS } from "./permissions";

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  super_admin: Object.values(PERMISSIONS).flatMap((resource) =>
    Object.values(resource)
  ) as Permission[],

  admin: [
    PERMISSIONS.USERS.CREATE,
    PERMISSIONS.USERS.READ,
    PERMISSIONS.USERS.UPDATE,
    PERMISSIONS.USERS.DELETE,
    PERMISSIONS.USERS.MANAGE_ROLES,
    PERMISSIONS.PROJECTS.CREATE,
    PERMISSIONS.PROJECTS.READ,
    PERMISSIONS.PROJECTS.UPDATE,
    PERMISSIONS.PROJECTS.DELETE,
    PERMISSIONS.PROJECTS.MANAGE_MEMBERS,
    PERMISSIONS.ORGANIZATIONS.CREATE,
    PERMISSIONS.ORGANIZATIONS.READ,
    PERMISSIONS.ORGANIZATIONS.UPDATE,
    PERMISSIONS.ORGANIZATIONS.MANAGE_MEMBERS,
    PERMISSIONS.ROLES.READ,
    PERMISSIONS.AUDIT_LOGS.READ,
    PERMISSIONS.AUDIT_LOGS.EXPORT,
    PERMISSIONS.NOTIFICATIONS.CREATE,
    PERMISSIONS.NOTIFICATIONS.READ,
    PERMISSIONS.NOTIFICATIONS.UPDATE,
    PERMISSIONS.NOTIFICATIONS.DELETE,
    PERMISSIONS.SETTINGS.READ,
    PERMISSIONS.SETTINGS.UPDATE,
  ] as Permission[],

  manager: [
    PERMISSIONS.USERS.READ,
    PERMISSIONS.PROJECTS.CREATE,
    PERMISSIONS.PROJECTS.READ,
    PERMISSIONS.PROJECTS.UPDATE,
    PERMISSIONS.PROJECTS.MANAGE_MEMBERS,
    PERMISSIONS.ORGANIZATIONS.READ,
    PERMISSIONS.ORGANIZATIONS.UPDATE,
    PERMISSIONS.ROLES.READ,
    PERMISSIONS.AUDIT_LOGS.READ,
    PERMISSIONS.NOTIFICATIONS.CREATE,
    PERMISSIONS.NOTIFICATIONS.READ,
    PERMISSIONS.NOTIFICATIONS.UPDATE,
    PERMISSIONS.SETTINGS.READ,
  ] as Permission[],

  user: [
    PERMISSIONS.PROJECTS.READ,
    PERMISSIONS.ORGANIZATIONS.READ,
    PERMISSIONS.NOTIFICATIONS.READ,
    PERMISSIONS.NOTIFICATIONS.UPDATE,
    PERMISSIONS.SETTINGS.READ,
  ] as Permission[],
};

export function hasPermission(role: Role, permission: Permission): boolean {
  const rolePermissions = ROLE_PERMISSIONS[role];
  if (!rolePermissions) return false;
  return rolePermissions.includes(permission);
}

export function hasAnyPermission(
  role: Role,
  permissions: Permission[]
): boolean {
  const rolePermissions = ROLE_PERMISSIONS[role];
  if (!rolePermissions) return false;
  return permissions.some((permission) => rolePermissions.includes(permission));
}

export function hasAllPermissions(
  role: Role,
  permissions: Permission[]
): boolean {
  const rolePermissions = ROLE_PERMISSIONS[role];
  if (!rolePermissions) return false;
  return permissions.every((permission) =>
    rolePermissions.includes(permission)
  );
}

export function isRoleAtLeast(role: Role, requiredRole: Role): boolean {
  return ROLE_HIERARCHY[role] >= ROLE_HIERARCHY[requiredRole];
}

export function getRolePermissions(role: Role): Permission[] {
  return ROLE_PERMISSIONS[role] ?? [];
}

export function isSuperAdmin(role: Role): boolean {
  return role === ROLES.SUPER_ADMIN;
}

export function isAdmin(role: Role): boolean {
  return role === ROLES.ADMIN || role === ROLES.SUPER_ADMIN;
}
