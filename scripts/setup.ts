import { execSync } from "child_process";
import { existsSync, writeFileSync } from "fs";
import { join } from "path";

function run(command: string, description: string) {
  console.log(`\n🔧 ${description}...`);
  try {
    execSync(command, { stdio: "inherit" });
    console.log(`✅ ${description} - Done`);
  } catch (error) {
    console.error(`❌ ${description} - Failed`);
    throw error;
  }
}

function main() {
  console.log("🚀 AgentForge Project Setup\n");

  const rootDir = process.cwd();
  const envPath = join(rootDir, ".env");

  if (!existsSync(envPath)) {
    console.log("📝 Creating .env file...");
    const envContent = `DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="agentforge-dev-secret-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
OPENAI_API_KEY=""
ANTHROPIC_API_KEY=""
GOOGLE_AI_API_KEY=""
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""
`;
    writeFileSync(envPath, envContent);
    console.log("✅ .env file created");
  } else {
    console.log("ℹ️  .env file already exists, skipping");
  }

  run("bun install", "Installing dependencies");
  run("bunx prisma generate", "Generating Prisma client");

  const dbPath = join(rootDir, "prisma", "dev.db");
  if (!existsSync(dbPath)) {
    console.log("\n📝 Note: Run 'bunx prisma db push' or migrations to create the database schema.");
  } else {
    console.log("ℹ️  Database already exists, skipping migration");
  }

  console.log("\n" + "=".repeat(50));
  console.log("🎉 Setup complete! To get started:");
  console.log("");
  console.log("  bun run dev          - Start development server");
  console.log("  bun run lint         - Run ESLint");
  console.log("  bun run test         - Run tests");
  console.log("  bun run seed         - Seed the database");
  console.log("");
  console.log("  📖 See docs/ for full documentation");
  console.log("=".repeat(50) + "\n");
}

main();
