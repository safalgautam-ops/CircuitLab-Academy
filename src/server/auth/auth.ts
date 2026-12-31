import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { getServerEnv } from "@/lib/env";
import { getDb } from "@/server/db/client";
import { account, session, user, verification } from "@/server/db/schema";

export const PASSWORD_MIN_LENGTH = 10;
export const PASSWORD_MAX_LENGTH = 128;

export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days without activity
export const SESSION_REFRESH_AGE_SECONDS = 60 * 60 * 24; // extend at most once a day
export const SESSION_CACHE_MAX_AGE_SECONDS = 60 * 5; // 5 minutes

function createAuth() {
  const env = getServerEnv();
  return betterAuth({
    appName: "CircuitLab Academy",
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    database: drizzleAdapter(getDb(), {
      provider: "pg",
      schema: { user, session, account, verification },
    }),
    emailAndPassword: {
      enabled: true,
      minPasswordLength: PASSWORD_MIN_LENGTH,
      maxPasswordLength: PASSWORD_MAX_LENGTH,
      autoSignIn: true,
      // Disabled until transactional email delivery is configured.
      requireEmailVerification: false,
    },
    session: {
      // The session token is the long-lived credential (an opaque, HttpOnly
      // cookie backed by a database row). Each refresh pushes expiry forward.
      expiresIn: SESSION_MAX_AGE_SECONDS,
      updateAge: SESSION_REFRESH_AGE_SECONDS,
      // Short-lived signed copy of the session, re-issued from the database
      // once it expires. Reads trust it; writes always re-check the database.
      cookieCache: { enabled: true, maxAge: SESSION_CACHE_MAX_AGE_SECONDS, strategy: "compact" },
    },
    rateLimit: {
      enabled: true,
      window: 60,
      max: 100,
      customRules: {
        "/sign-in/email": { window: 60, max: 10 },
        "/sign-up/email": { window: 60, max: 10 },
      },
    },
    telemetry: { enabled: false },
  });
}

type Auth = ReturnType<typeof createAuth>;
let instance: Auth | undefined;

/** Lazily created so builds and static pages do not require auth configuration. */
export function getAuth(): Auth {
  instance ??= createAuth();
  return instance;
}
