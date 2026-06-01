// Next.js 16 Instrumentation Hook
// This file runs once per server instance (not per request)
// Use it for observability, monitoring, and service initialization
// Docs: https://nextjs.org/docs/app/api-reference/file-conventions/instrumentation

export async function register() {
  // Only run on server side
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { logger } = await import("@/lib/logger");
    logger.info("AgentForge server starting", {
      nodeEnv: process.env.NODE_ENV,
      runtime: process.env.NEXT_RUNTIME,
    });
  }
}
