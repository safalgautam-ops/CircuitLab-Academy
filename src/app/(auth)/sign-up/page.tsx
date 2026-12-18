import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthPageContent } from "@/components/auth/auth-page";

export const metadata: Metadata = { title: "Create an account" };

export default function SignUpPage({ searchParams }: PageProps<"/sign-up">) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Create an account</h1>
        <p className="mt-1 text-sm text-muted-foreground">Save your progress and checkpoint results.</p>
      </div>
      <Suspense fallback={<p className="text-sm text-muted-foreground">Loading…</p>}>
        <AuthPageContent mode="sign-up" searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
