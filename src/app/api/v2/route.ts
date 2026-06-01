import { NextResponse } from "next/server";
import { logger } from "@/lib/logger";
import { withRequestLogging } from "@/server/middleware/request-logger";

const API_V2_INFO = {
  version: "2.0.0",
  apiVersion: "v2",
  status: "active",
  deprecated: false,
  changelog: [
    {
      version: "2.0.0",
      date: "2025-03-04",
      changes: [
        "Added structured logging across all endpoints",
        "Added request ID tracing via x-request-id header",
        "Added retry logic with exponential backoff for AI provider calls",
        "Added timeout protection for AI provider requests",
      ],
    },
  ],
  endpoints: {
    health: "/api/v2/health",
    auth: {
      login: "POST /api/v2/auth/login",
      register: "POST /api/v2/auth/register",
      logout: "POST /api/v2/auth/logout",
    },
    projects: {
      list: "GET /api/v2/projects",
      create: "POST /api/v2/projects",
      get: "GET /api/v2/projects/:id",
      update: "PATCH /api/v2/projects/:id",
      delete: "DELETE /api/v2/projects/:id",
    },
    ai: {
      chat: "POST /api/v2/ai/chat",
      models: "GET /api/v2/ai/models",
    },
  },
  migrationGuide: "https://docs.agentforge.dev/api/v2/migration",
} as const;

async function handler() {
  logger.info("API v2 info requested");

  return NextResponse.json(
    {
      success: true,
      data: API_V2_INFO,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=300",
      },
    }
  );
}

export const GET = withRequestLogging(handler);
