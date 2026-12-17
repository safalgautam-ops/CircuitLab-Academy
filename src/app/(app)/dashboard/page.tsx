import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { LoadingBlock } from "@/components/loading-block";
import { PageHeader } from "@/components/page-placeholder";
import { VerificationBadge } from "@/components/learning/verification-badge";
import { Button } from "@/components/ui/button";
import { hasTheoryVerification, verificationStatusLabels } from "@/domain/learning/verification-status";
import { getCurrentUser } from "@/server/auth/session";
import { getDashboardLessons } from "@/server/learning/queries";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-8">
      <PageHeader title="Dashboard" description="Your learning progress, checkpoints and next steps." />
      <Suspense fallback={<LoadingBlock label="Loading your progress" />}>
        <DashboardContent />
      </Suspense>
    </div>
  );
}

async function DashboardContent() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <section className="flex flex-col items-start gap-3 rounded-lg border p-6">
        <h2 className="font-semibold">Track your learning</h2>
        <p className="text-sm text-muted-foreground">
          Sign in to save lesson progress and checkpoint results. You can read lessons without an account.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild><Link href="/sign-in?next=/dashboard">Sign in</Link></Button>
          <Button asChild variant="outline"><Link href="/learn">Browse lessons</Link></Button>
        </div>
      </section>
    );
  }

  const lessons = await getDashboardLessons(user.id);
  const verified = lessons.filter((l) => hasTheoryVerification(l.status)).length;
  const inProgress = lessons.filter((l) => l.status === "learning").length;
  const next = lessons.find((l) => l.status === "learning") ?? lessons.find((l) => l.status === "not_started");

  return (
    <>
      <p>Welcome back, <span className="font-medium">{user.name}</span>.</p>

      <section aria-labelledby="summary" className="grid gap-4 sm:grid-cols-3">
        <h2 id="summary" className="sr-only">Summary</h2>
        <Stat label="Lessons theory-verified" value={`${verified} of ${lessons.length}`} />
        <Stat label="Lessons in progress" value={String(inProgress)} />
        <Stat label="Checkpoints remaining" value={String(lessons.length - verified)} />
      </section>

      {next && (
        <section aria-labelledby="next-up" className="flex flex-col gap-3 rounded-lg border p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="next-up" className="text-sm font-medium text-muted-foreground">Next up</h2>
            <p className="font-semibold">{next.title}</p>
            <p className="text-sm text-muted-foreground">{next.pathTitle}</p>
          </div>
          <Button asChild>
            <Link href={`/learn/${next.pathSlug}/${next.slug}`}>
              {next.status === "learning" ? "Continue" : "Start"} <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </section>
      )}

      <section aria-labelledby="lesson-progress">
        <h2 id="lesson-progress" className="text-xl font-semibold">Lesson progress</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Opening a lesson marks it “{verificationStatusLabels.learning}”. Passing its checkpoint marks it “
          {verificationStatusLabels.theory_verified}”. Simulation and physical verification arrive in later phases.
        </p>
        <ul className="mt-4 divide-y rounded-lg border">
          {lessons.map((l) => (
            <li key={l.id} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <Link href={`/learn/${l.pathSlug}/${l.slug}`} className="font-medium hover:underline">{l.title}</Link>
              <VerificationBadge status={l.status} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
  );
}
