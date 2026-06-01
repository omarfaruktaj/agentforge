import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { AppError, toApiResponse } from "./errors";
import { rateLimit, getRateLimitHeaders } from "./rate-limit";
import type { Permission } from "@/features/auth/permissions/permissions";
import type { Role } from "@/features/auth/permissions/roles";
import { hasPermission as checkPermission } from "@/features/auth/permissions/policies";
import { logger } from "@/lib/logger";

interface ApiHandlerOptions {
  requireAuth?: boolean;
  permissions?: Permission[];
  role?: Role;
  rateLimit?: {
    windowMs: number;
    maxRequests: number;
  };
}

type HandlerContext = {
  params: Promise<Record<string, string | string[]>>;
};

export function apiHandler(
  handler: (
    request: NextRequest,
    context: HandlerContext
  ) => Promise<NextResponse>,
  options: ApiHandlerOptions = {}
) {
  return async (
    request: NextRequest,
    context: HandlerContext
  ): Promise<NextResponse> => {
    try {
      // Rate limiting
      if (options.rateLimit) {
        const ip =
          request.headers.get("x-forwarded-for") ??
          request.headers.get("x-real-ip") ??
          "unknown";
        const identifier = `${ip}:${request.nextUrl.pathname}`;
        const result = rateLimit(identifier, options.rateLimit);

        if (!result.success) {
          return NextResponse.json(
            {
              success: false,
              error: "Too many requests. Please try again later.",
            },
            {
              status: 429,
              headers: getRateLimitHeaders(
                result.remaining,
                result.resetTime,
                options.rateLimit.maxRequests
              ),
            }
          );
        }
      }

      // Authentication check
      if (options.requireAuth) {
        const { getToken } = await import("next-auth/jwt");
        const token = await getToken({
          req: request,
          secret: process.env.NEXTAUTH_SECRET,
        });

        if (!token) {
          return NextResponse.json(
            { success: false, error: "Authentication required" },
            { status: 401 }
          );
        }

        // Permission check
        if (options.permissions && options.permissions.length > 0) {
          const role = (token.role as Role) ?? "user";
          const hasRequired = options.permissions.every((perm) =>
            checkPermission(role, perm)
          );
          if (!hasRequired) {
            return NextResponse.json(
              { success: false, error: "Insufficient permissions" },
              { status: 403 }
            );
          }
        }

        // Role check
        if (options.role) {
          const role = (token.role as Role) ?? "user";
          const userLevel = getRoleLevel(role);
          const requiredLevel = getRoleLevel(options.role);
          if (userLevel < requiredLevel) {
            return NextResponse.json(
              { success: false, error: "Insufficient role level" },
              { status: 403 }
            );
          }
        }
      }

      return await handler(request, context);
    } catch (error) {
      logger.error("API handler error", error, {
        path: request.nextUrl.pathname,
        method: request.method,
      });

      if (error instanceof AppError) {
        return NextResponse.json(toApiResponse(error), {
          status: error.statusCode,
        });
      }

      if (error instanceof Error) {
        return NextResponse.json(
          { success: false, error: error.message },
          { status: 500 }
        );
      }

      return NextResponse.json(
        { success: false, error: "An unexpected error occurred" },
        { status: 500 }
      );
    }
  };
}

function getRoleLevel(role: Role): number {
  const levels: Record<Role, number> = {
    super_admin: 4,
    admin: 3,
    manager: 2,
    user: 1,
  };
  return levels[role] ?? 0;
}
