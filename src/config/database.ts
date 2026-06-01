export const databaseConfig = {
  url: process.env.DATABASE_URL ?? "file:./dev.db",
  connectionLimit: 5,
  poolTimeout: 10,
  queryTimeout: 30,
  logging: process.env.NODE_ENV === "development",
} as const;

export const prismaConfig = {
  log: process.env.NODE_ENV === "development"
    ? (["query", "error", "warn"] as const)
    : (["error"] as const),
  errorFormat: "colorless" as const,
} as const;

export const migrationConfig = {
  directory: "prisma/migrations",
  seedFile: "prisma/seed.ts",
} as const;

export type DatabaseConfig = typeof databaseConfig;
export type PrismaConfig = typeof prismaConfig;
