import { z } from "zod";

/**
 * Server-side environment schema. Pure and framework-independent so it can be
 * unit tested; use `getServerEnv()` from `@/lib/env` in application code.
 */
export const serverEnvSchema = z.object({
  DATABASE_URL: z.url({
    protocol: /^postgres(ql)?$/,
    error: "DATABASE_URL must be a postgres:// or postgresql:// URL",
  }),
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

export class EnvValidationError extends Error {
  readonly issues: readonly string[];

  constructor(issues: readonly string[]) {
    super(`Invalid environment configuration:\n  - ${issues.join("\n  - ")}`);
    this.name = "EnvValidationError";
    this.issues = issues;
  }
}

/**
 * Validates environment values. Error messages name the offending variable but
 * never include its value, so secrets are not written to logs.
 */
export function parseServerEnv(
  source: Record<string, string | undefined>,
): ServerEnv {
  const result = serverEnvSchema.safeParse(source);
  if (result.success) return result.data;

  const issues = result.error.issues.map((issue) => {
    const key = issue.path.join(".") || "(root)";
    const value = source[key];
    const detail =
      value === undefined || value === "" ? "is required" : issue.message;
    return `${key}: ${detail}`;
  });
  throw new EnvValidationError(issues);
}
