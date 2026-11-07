import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthPageContent } from "@/components/auth/auth-page";

export const metadata: Metadata = { title: "Create an account" };

export default function SignUpPage({ searchParams }: PageProps<"/sign-up">) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
        <p className="text-sm text-muted-foreground">Save your progress and checkpoint results. It takes less than a minute.</p>
      </div>
      <Suspense fallback={<p className="text-sm text-muted-foreground">Loading…</p>}>
        <AuthPageContent mode="sign-up" searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
