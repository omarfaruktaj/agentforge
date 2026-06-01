import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { logger } from "@/lib/logger";

type HandlerContext = {
  params: Promise<Record<string, string | string[]>>;
};

type RequestHandler = (
  request: NextRequest,
  context: HandlerContext
) => Promise<NextResponse>;

function generateRequestId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 10);
  return `req_${timestamp}_${random}`;
}

function getClientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}

function getUserAgent(request: NextRequest): string {
  return request.headers.get("user-agent") ?? "unknown";
}

/**
 * Wraps an API route handler with structured request/response logging.
 *
 * Logs:
 *  - Request ID (from `x-request-id` header or auto-generated)
 *  - HTTP method and path
 *  - Client IP and user-agent
 *  - Response status code
 *  - Request duration in milliseconds
 *
 * Usage:
 * ```ts
 * export const GET = withRequestLogging(async (request, context) => {
 *   // your handler
 * });
 * ```
 */
export function withRequestLogging(handler: RequestHandler): RequestHandler {
  return async (request: NextRequest, context: HandlerContext) => {
    const requestId =
      request.headers.get("x-request-id") ?? generateRequestId();
    const method = request.method;
    const path = request.nextUrl.pathname + request.nextUrl.search;
    const startTime = performance.now();

    const requestLogger = logger.withContext({
      requestId,
      method,
      path,
    });

    requestLogger.info("Incoming request", {
      ip: getClientIp(request),
      userAgent: getUserAgent(request),
    });

    try {
      const response = await handler(request, context);

      const duration = Math.round((performance.now() - startTime) * 100) / 100;

      requestLogger.info("Request completed", {
        status: response.status,
        durationMs: duration,
      });

      // Attach request ID to the response so callers can reference it
      response.headers.set("x-request-id", requestId);

      return response;
    } catch (error) {
      const duration = Math.round((performance.now() - startTime) * 100) / 100;

      requestLogger.error("Request failed", error, {
        durationMs: duration,
      });

      throw error;
    }
  };
}
