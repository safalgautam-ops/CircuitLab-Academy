import { redirect } from "next/navigation";
import { getCurrentUser } from "@/server/auth/session";
import { safeRedirectPath } from "@/lib/safe-redirect";
import { AuthForm } from "./auth-form";

/** Request-time part of the auth pages: redirects learners who are already signed in. */
export async function AuthPageContent({
  mode,
  searchParams,
}: {
  mode: "sign-in" | "sign-up";
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : undefined;
  if (await getCurrentUser()) redirect(safeRedirectPath(next));
  return <AuthForm mode={mode} next={next} />;
}
