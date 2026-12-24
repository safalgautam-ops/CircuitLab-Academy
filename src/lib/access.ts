/**
 * Route access rules shared by the proxy and server code. Everything inside
 * the app requires a signed-in learner; only the landing page, the auth pages
 * and the public API routes are open.
 */
export const PROTECTED_PREFIXES = ["/dashboard", "/learn", "/components", "/circuit-lab", "/hardware-lab"] as const;

export function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

/** Sign-in URL that returns the learner to `next` (a same-origin path) afterwards. */
export function signInPath(next?: string): string {
  return next && next.startsWith("/") && !next.startsWith("//") ? `/sign-in?next=${encodeURIComponent(next)}` : "/sign-in";
}
