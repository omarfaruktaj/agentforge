import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import type { Role } from "./roles";
import type { Permission } from "./permissions";
import {
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  isRoleAtLeast,
} from "./policies";

async function getSessionFromRequest(request: NextRequest) {
  const { getToken } = await import("next-auth/jwt");
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });
  return token;
}

export function withAuth(
  handler: (request: NextRequest, context: unknown) => Promise<NextResponse>
) {
  return async (
    request: NextRequest,
    context: unknown
  ): Promise<NextResponse> => {
    const token = await getSessionFromRequest(request);

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Authentication required" },
        { status: 401 }
      );
    }

    return handler(request, context);
  };
}

export function withPermission(
  handler: (request: NextRequest, context: unknown) => Promise<NextResponse>,
  permission: Permission
) {
  return async (
    request: NextRequest,
    context: unknown
  ): Promise<NextResponse> => {
    const token = await getSessionFromRequest(request);

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Authentication required" },
        { status: 401 }
      );
    }

    const role = token.role as Role;
    if (!hasPermission(role, permission)) {
      return NextResponse.json(
        { success: false, error: "Insufficient permissions" },
        { status: 403 }
      );
    }

    return handler(request, context);
  };
}

export function withRole(
  handler: (request: NextRequest, context: unknown) => Promise<NextResponse>,
  requiredRole: Role
) {
  return async (
    request: NextRequest,
    context: unknown
  ): Promise<NextResponse> => {
    const token = await getSessionFromRequest(request);

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Authentication required" },
        { status: 401 }
      );
    }

    const role = token.role as Role;
    if (!isRoleAtLeast(role, requiredRole)) {
      return NextResponse.json(
        { success: false, error: "Insufficient role level" },
        { status: 403 }
      );
    }

    return handler(request, context);
  };
}

export function withAnyPermission(
  handler: (request: NextRequest, context: unknown) => Promise<NextResponse>,
  permissions: Permission[]
) {
  return async (
    request: NextRequest,
    context: unknown
  ): Promise<NextResponse> => {
    const token = await getSessionFromRequest(request);

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Authentication required" },
        { status: 401 }
      );
    }

    const role = token.role as Role;
    if (!hasAnyPermission(role, permissions)) {
      return NextResponse.json(
        { success: false, error: "Insufficient permissions" },
        { status: 403 }
      );
    }

    return handler(request, context);
  };
}

export function withAllPermissions(
  handler: (request: NextRequest, context: unknown) => Promise<NextResponse>,
  permissions: Permission[]
) {
  return async (
    request: NextRequest,
    context: unknown
  ): Promise<NextResponse> => {
    const token = await getSessionFromRequest(request);

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Authentication required" },
        { status: 401 }
      );
    }

    const role = token.role as Role;
    if (!hasAllPermissions(role, permissions)) {
      return NextResponse.json(
        { success: false, error: "Insufficient permissions" },
        { status: 403 }
      );
    }

    return handler(request, context);
  };
}
