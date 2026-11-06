import { existsSync } from "node:fs";
import { defineConfig } from "drizzle-kit";
import { parseDatabaseEnv } from "./src/lib/env-schema";

// Load .env for Drizzle Kit under Node. Existing variables are not overridden.
if (existsSync(".env") && typeof process.loadEnvFile === "function") {
  process.loadEnvFile(".env");
}

const env = parseDatabaseEnv(process.env);

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/server/db/schema/index.ts",
  out: "./drizzle",
  dbCredentials: { url: env.DATABASE_URL },
  strict: true,
  verbose: true,
});
