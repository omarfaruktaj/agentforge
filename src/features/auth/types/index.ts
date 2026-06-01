import type { Role } from "../permissions/roles";
import type { Permission } from "../permissions/permissions";

export interface AuthUser {
  id: string;
  email: string;
  name?: string | null;
  image?: string | null;
  role: Role;
  permissions: Permission[];
}

export interface AuthSession {
  user: AuthUser;
  expires: string;
}

export interface AuthTokens {
  id: string;
  role: Role;
  permissions: Permission[];
  email: string;
  name?: string | null;
  picture?: string | null;
}

export type OAuthProvider = "google" | "github";

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  user?: AuthUser;
  error?: string;
}
