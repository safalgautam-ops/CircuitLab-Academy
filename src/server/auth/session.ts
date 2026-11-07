import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { signInPath } from "@/lib/access";
import { getAuth } from "./auth";

/** Narrow, client-safe view of the signed-in learner. */
export type CurrentUser = { id: string; name: string; email: string };

/**
 * Reads the session from request cookies, trusting the short-lived signed
 * session cache when it is still valid. Deduplicated per request. Request-time
 * only: call it inside a <Suspense> boundary (Cache Components) or in a Server Action.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const result = await getAuth().api.getSession({ headers: await headers() });
  if (!result) return null;
  return { id: result.user.id, name: result.user.name, email: result.user.email };
});

/** Like getCurrentUser, but sends anonymous visitors to sign-in and back to `next`. */
export async function requireUser(next?: string): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect(signInPath(next));
  return user;
}

/**
 * Checks the session against the database, skipping the signed cookie cache,
 * so a signed-out or revoked session cannot write data. Use before mutations.
 */
export async function getVerifiedUser(): Promise<CurrentUser | null> {
  const result = await getAuth().api.getSession({
    headers: await headers(),
    query: { disableCookieCache: true },
  });
  if (!result) return null;
  return { id: result.user.id, name: result.user.name, email: result.user.email };
}
