import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { getServerEnv } from "@/lib/env";
import { getDb } from "@/server/db/client";
import { account, session, user, verification } from "@/server/db/schema";

const LOOPBACK_HOSTNAMES = new Set(["localhost", "127.0.0.1", "[::1]"]);

/**
 * Host patterns accepted for local development. Ports are part of the host,
 * so each pattern allows any port as well as the bare hostname.
 */
const LOOPBACK_HOST_PATTERNS = [
  "localhost",
  "localhost:*",
  "127.0.0.1",
  "127.0.0.1:*",
  "[::1]",
  "[::1]:*",
];

/**
 * Returns the browser origin of a development request when it is a loopback
 * origin (localhost, 127.0.0.1 or ::1) on any port. Returns undefined for
 * anything else, so production-style origins are never trusted implicitly.
 */
function getLoopbackRequestOrigin(request?: Request): string | undefined {
  const rawOrigin = request?.headers.get("origin");
  if (!rawOrigin) return undefined;
  try {
    const url = new URL(rawOrigin);
    if (url.protocol !== "http:" && url.protocol !== "https:") return undefined;
    if (!LOOPBACK_HOSTNAMES.has(url.hostname)) return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}

export const PASSWORD_MIN_LENGTH = 10;
export const PASSWORD_MAX_LENGTH = 128;

export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days without activity
export const SESSION_REFRESH_AGE_SECONDS = 60 * 60 * 24; // extend at most once a day
export const SESSION_CACHE_MAX_AGE_SECONDS = 60 * 5; // 5 minutes

function createAuth() {
  const env = getServerEnv();
  const isDevelopment = env.NODE_ENV === "development";
  return betterAuth({
    appName: "CircuitLab Academy",
    // Development is reached through whichever loopback name and port the
    // browser uses (localhost or 127.0.0.1), so resolve the base URL from the
    // request host instead of pinning one. Production keeps the exact
    // configured origin.
    baseURL: isDevelopment
      ? {
          allowedHosts: LOOPBACK_HOST_PATTERNS,
          protocol: "http",
          fallback: env.BETTER_AUTH_URL,
        }
      : env.BETTER_AUTH_URL,
    trustedOrigins: isDevelopment
      ? (request) => {
          const origin = getLoopbackRequestOrigin(request);
          return origin ? [origin] : [];
        }
      : [],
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
