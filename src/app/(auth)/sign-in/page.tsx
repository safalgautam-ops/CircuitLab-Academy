import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthPageContent } from "@/components/auth/auth-page";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
        <p className="mt-1 text-sm text-muted-foreground">Continue your lessons and checkpoints.</p>
      </div>
      <Suspense fallback={<p className="text-sm text-muted-foreground">Loading…</p>}>
        <AuthPageContent mode="sign-in" searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
