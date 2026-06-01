"use client";

import { useSession } from "next-auth/react";
import type { Role } from "../permissions/roles";
import type { Permission } from "../permissions/permissions";
import {
  hasPermission as checkPermission,
  hasAnyPermission as checkAnyPermission,
  hasAllPermissions as checkAllPermissions,
  isRoleAtLeast,
} from "../permissions/policies";

export function usePermissions() {
  const { data: session, status } = useSession();

  const role = (session?.user?.role ?? "user") as Role;
  const permissions = (session?.user?.permissions ?? []) as Permission[];
  const isLoading = status === "loading";
  const isAuthenticated = status === "authenticated";

  return {
    role,
    permissions,
    isLoading,
    isAuthenticated,
    hasPermission: (permission: Permission) => checkPermission(role, permission),
    hasAnyPermission: (perms: Permission[]) => checkAnyPermission(role, perms),
    hasAllPermissions: (perms: Permission[]) =>
      checkAllPermissions(role, perms),
    isRoleAtLeast: (requiredRole: Role) => isRoleAtLeast(role, requiredRole),
  };
}
