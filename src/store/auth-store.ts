import { create } from "zustand";
import type { User, UserRole } from "@/types";
import {
  ROLE_PERMISSIONS,
  type Role,
  type Permission,
} from "@/features/auth/permissions";

// ---- Auth Store Types ----

interface AuthState {
  // State
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  setUser: (user: User | null) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  logout: () => void;
  hasPermission: (permission: Permission) => boolean;
  hasRole: (role: UserRole) => boolean;
  hasAnyRole: (roles: UserRole[]) => boolean;
}

/**
 * Convert UserRole (UPPER_CASE e.g. "SUPER_ADMIN") to Role (lowercase e.g. "super_admin")
 * so it can be used with the canonical permissions system.
 */
function userRoleToRole(userRole: UserRole): Role {
  const roleMap: Record<UserRole, Role> = {
    SUPER_ADMIN: "super_admin",
    ADMIN: "admin",
    MANAGER: "manager",
    USER: "user",
    VIEWER: "user", // VIEWER maps to user as the closest permission level
  };
  return roleMap[userRole] ?? "user";
}

// ---- Auth Store ----

export const useAuthStore = create<AuthState>((set, get) => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  // Actions
  setUser: (user) =>
    set({
      user,
      isAuthenticated: !!user,
      isLoading: false,
      error: null,
    }),

  setLoading: (isLoading) =>
    set({ isLoading }),

  setError: (error) =>
    set({ error, isLoading: false }),

  logout: () =>
    set({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
    }),

  hasPermission: (permission) => {
    const { user } = get();
    if (!user) return false;

    // Super admin has all permissions
    if (user.role === "SUPER_ADMIN") return true;

    // Convert UserRole to Role for the canonical permissions system
    const role = userRoleToRole(user.role);
    const rolePermissions = ROLE_PERMISSIONS[role] ?? [];
    return rolePermissions.includes(permission);
  },

  hasRole: (role) => {
    const { user } = get();
    return user?.role === role;
  },

  hasAnyRole: (roles) => {
    const { user } = get();
    if (!user) return false;
    return roles.includes(user.role);
  },
}));
