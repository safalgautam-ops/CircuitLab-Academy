import "server-only";
import { headers } from "next/headers";
import { getAuth } from "./auth";

/** Narrow, client-safe view of the signed-in learner. */
export type CurrentUser = { id: string; name: string; email: string };

/**
 * Reads the session from request cookies. Request-time only: call it inside a
 * <Suspense> boundary (Cache Components) or in a Server Action.
 */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const result = await getAuth().api.getSession({ headers: await headers() });
  if (!result) return null;
  return { id: result.user.id, name: result.user.name, email: result.user.email };
}
