import { z } from "zod";

const envSchema = z.object({
  // Node environment
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  // Database
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),

  // NextAuth
  NEXTAUTH_SECRET: z.string().min(32, "NEXTAUTH_SECRET must be at least 32 characters"),
  NEXTAUTH_URL: z.string().url("NEXTAUTH_URL must be a valid URL"),

  // NextAuth OAuth Providers (optional)
  GITHUB_CLIENT_ID: z.string().optional(),
  GITHUB_CLIENT_SECRET: z.string().optional(),
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),

  // AI Providers (optional)
  OPENAI_API_KEY: z.string().optional(),
  ANTHROPIC_API_KEY: z.string().optional(),
  CUSTOM_AI_API_KEY: z.string().optional(),
  CUSTOM_AI_BASE_URL: z.string().url().optional(),

  // App URLs
  NEXT_PUBLIC_APP_URL: z.string().url().optional(),

  // Monitoring (optional)
  SENTRY_DSN: z.string().optional(),
  NEXT_PUBLIC_SENTRY_DSN: z.string().optional(),

  // Analytics (optional)
  NEXT_PUBLIC_ANALYTICS_ID: z.string().optional(),
});

const envServerSchema = envSchema;

function validateEnv() {
  const parsed = envServerSchema.safeParse(process.env);

  if (!parsed.success) {
    console.error("❌ Invalid environment variables:", parsed.error.flatten().fieldErrors);
    if (process.env.NODE_ENV === "production") {
      throw new Error("Invalid environment variables");
    }
    // In development, log warnings but don't crash
    console.warn("⚠️  Some environment variables are invalid. Using defaults where possible.");
  }

  return parsed.success ? parsed.data : null;
}

export const env = validateEnv();

export type Env = z.infer<typeof envSchema>;

// Helper to check if a specific env var is set
export function hasEnvVar(key: keyof Env): boolean {
  return Boolean(process.env[key]);
}

// Helper to get an env var with a fallback
export function getEnvVar(key: keyof Env, fallback: string = ""): string {
  return process.env[key] ?? fallback;
}
