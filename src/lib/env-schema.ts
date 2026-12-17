import { z } from "zod";

/**
 * Environment schemas. Pure and framework-independent so they can be unit
 * tested and reused by tooling; application code uses `getServerEnv()`.
 */
const databaseUrl = z.url({
  protocol: /^postgres(ql)?$/,
  error: "DATABASE_URL must be a postgres:// or postgresql:// URL",
});

/** Only what database tooling (Drizzle Kit, seed script) needs. */
export const databaseEnvSchema = z.object({ DATABASE_URL: databaseUrl });

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

export const serverEnvSchema = databaseEnvSchema
  .extend({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    BETTER_AUTH_SECRET: z
      .string()
      .min(32, "BETTER_AUTH_SECRET must be at least 32 characters")
      .refine((s) => !s.startsWith("replace-with"), "BETTER_AUTH_SECRET is still the placeholder value"),
    BETTER_AUTH_URL: z.url({
      protocol: /^https?$/,
      error: "BETTER_AUTH_URL must be an http(s) URL",
    }),
  })
  .superRefine((env, ctx) => {
    const url = new URL(env.BETTER_AUTH_URL);
    if (env.NODE_ENV === "production" && url.protocol === "http:" && !LOCAL_HOSTS.has(url.hostname)) {
      ctx.addIssue({
        code: "custom",
        path: ["BETTER_AUTH_URL"],
        message: "BETTER_AUTH_URL must use https in production (except localhost)",
      });
    }
  });

export type ServerEnv = z.infer<typeof serverEnvSchema>;
export type DatabaseEnv = z.infer<typeof databaseEnvSchema>;

export class EnvValidationError extends Error {
  readonly issues: readonly string[];

  constructor(issues: readonly string[]) {
    super(`Invalid environment configuration:\n  - ${issues.join("\n  - ")}`);
    this.name = "EnvValidationError";
    this.issues = issues;
  }
}

/**
 * Validates environment values against a schema. Error messages name the
 * offending variable but never include its value, so secrets stay out of logs.
 */
export function parseEnv<S extends z.ZodType>(
  schema: S,
  source: Record<string, string | undefined>,
): z.infer<S> {
  const result = schema.safeParse(source);
  if (result.success) return result.data;

  const issues = result.error.issues.map((issue) => {
    const key = issue.path.join(".") || "(root)";
    const value = source[key];
    const detail = value === undefined || value === "" ? "is required" : issue.message;
    return `${key}: ${detail}`;
  });
  throw new EnvValidationError(issues);
}

export const parseServerEnv = (source: Record<string, string | undefined>): ServerEnv =>
  parseEnv(serverEnvSchema, source);

export const parseDatabaseEnv = (source: Record<string, string | undefined>): DatabaseEnv =>
  parseEnv(databaseEnvSchema, source);
