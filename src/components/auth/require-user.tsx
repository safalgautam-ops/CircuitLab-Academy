import { Suspense, type ReactNode } from "react";
import { LoadingBlock } from "@/components/loading-block";
import { requireUser } from "@/server/auth/session";

/**
 * Renders its children only for a signed-in learner and redirects everyone
 * else to sign-in. Nothing inside reaches the browser until the session is
 * checked, so even static pages stay private.
 */
export function RequireUser({ next, children }: { next: string; children: ReactNode }) {
  return (
    <Suspense fallback={<div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-10"><LoadingBlock label="Checking your session" /></div>}>
      <Gate next={next}>{children}</Gate>
    </Suspense>
  );
}

async function Gate({ next, children }: { next: string; children: ReactNode }) {
  await requireUser(next);
  return children;
}
