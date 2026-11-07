import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, BookOpen, CheckCircle2, Clock, GraduationCap, LineChart } from "lucide-react";
import { EmptyState } from "@/components/design/empty-state";
import { Meter } from "@/components/design/meter";
import { PageHeader } from "@/components/design/page-header";
import { StatTile } from "@/components/design/stat-tile";
import { LoadingBlock } from "@/components/loading-block";
import { VerificationBadge } from "@/components/learning/verification-badge";
import { Button } from "@/components/ui/button";
import { hasTheoryVerification } from "@/domain/learning/verification-status";
import { getCurrentUser } from "@/server/auth/session";
import { getDashboardLessons } from "@/server/learning/queries";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-8 sm:py-10">
      <Suspense
        fallback={
          <>
            <PageHeader eyebrow="Overview" title="Dashboard" description="Your learning progress, checkpoints and next steps." />
            <LoadingBlock label="Loading your progress" />
          </>
        }
      >
        <DashboardContent />
      </Suspense>
    </div>
  );
}

function greeting(): string {
  const hour = new Date().getHours();
  return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
}

async function DashboardContent() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <>
        <PageHeader eyebrow="Overview" title="Dashboard" description="Your learning progress, checkpoints and next steps." />
        <EmptyState
          icon={LineChart}
          title="Track your learning"
          actions={
            <>
              <Button asChild><Link href="/sign-in?next=/dashboard">Sign in</Link></Button>
              <Button asChild variant="outline"><Link href="/learn">Browse lessons</Link></Button>
            </>
          }
        >
          Sign in to save lesson progress and checkpoint results. You can read every lesson without an account.
        </EmptyState>
      </>
    );
  }

  const lessons = await getDashboardLessons(user.id);
  const verified = lessons.filter((l) => hasTheoryVerification(l.status)).length;
  const inProgress = lessons.filter((l) => l.status === "learning").length;
  const remainingMinutes = lessons.filter((l) => !hasTheoryVerification(l.status)).reduce((s, l) => s + l.estimatedMinutes, 0);
  const percent = lessons.length ? Math.round((verified / lessons.length) * 100) : 0;
  const next = lessons.find((l) => l.status === "learning") ?? lessons.find((l) => l.status === "not_started");
  const firstName = user.name.split(/\s+/)[0] ?? user.name;

  return (
    <>
      <PageHeader eyebrow="Overview" title="Dashboard">
        <p className="text-base text-muted-foreground">
          {greeting()}, <span className="font-medium text-foreground">{firstName}</span>. Welcome back — here&apos;s where you are.
        </p>
      </PageHeader>

      <section aria-labelledby="progress-heading" className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <div className="surface-card flex flex-col gap-6 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="progress-heading" className="text-sm font-medium text-muted-foreground">Overall progress</h2>
              <p className="mt-1 text-5xl font-semibold tracking-tight">{percent}%</p>
            </div>
            <span className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <GraduationCap className="size-5" aria-hidden="true" />
            </span>
          </div>
          <div className="mt-auto flex flex-col gap-3">
            <Meter label="Lessons theory-verified" value={verified} max={lessons.length} />
            <p className="text-xs text-muted-foreground">
              A lesson counts once you pass its checkpoint — opening it is not enough.
            </p>
          </div>
        </div>

        {next ? (
          <div className="surface-card relative flex flex-col justify-between gap-6 overflow-hidden p-6">
            <div className="bg-dot-grid absolute inset-0 opacity-70 [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
            <div className="relative flex flex-col gap-1.5">
              <p className="eyebrow">{next.status === "learning" ? "Continue learning" : "Next up"}</p>
              <p className="text-xl font-semibold tracking-tight">{next.title}</p>
              <p className="text-sm text-muted-foreground">{next.summary}</p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="size-3.5" aria-hidden="true" /> {next.estimatedMinutes} min · {next.pathTitle}
              </p>
            </div>
            <Button asChild className="relative w-full sm:w-fit">
              <Link href={`/learn/${next.pathSlug}/${next.slug}`}>
                {next.status === "learning" ? "Continue" : "Start"} lesson <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        ) : (
          <EmptyState icon={CheckCircle2} title="All available lessons verified" headingLevel={3}>
            New lessons and the Circuit Lab are coming next.
          </EmptyState>
        )}
      </section>

      <section aria-labelledby="summary-heading" className="grid gap-4 sm:grid-cols-3">
        <h2 id="summary-heading" className="sr-only">Summary</h2>
        <StatTile icon={CheckCircle2} label="Theory verified" value={String(verified)} hint={`of ${lessons.length} lessons`} />
        <StatTile icon={BookOpen} label="In progress" value={String(inProgress)} hint="opened, checkpoint not passed" />
        <StatTile icon={Clock} label="Time remaining" value={`${remainingMinutes} min`} hint="estimated, unverified lessons" />
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
        <section aria-labelledby="lesson-progress" className="flex flex-col gap-3">
          <h2 id="lesson-progress" className="text-lg font-semibold tracking-tight">Lesson progress</h2>
          <ul className="surface-card divide-y overflow-hidden">
            {lessons.map((l) => (
              <li key={l.id}>
                <Link
                  href={`/learn/${l.pathSlug}/${l.slug}`}
                  className="group flex flex-col gap-2 px-5 py-4 transition-colors hover:bg-secondary/60 focus-visible:bg-secondary/60 focus-visible:outline-none sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="min-w-0">
                    <span className="block font-medium group-hover:underline">{l.title}</span>
                    <span className="block text-xs text-muted-foreground">{l.pathTitle} · {l.estimatedMinutes} min</span>
                  </span>
                  <VerificationBadge status={l.status} />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <aside aria-labelledby="how-progress" className="surface-card h-fit p-5">
          <h2 id="how-progress" className="text-sm font-semibold">How progress works</h2>
          <ol className="mt-3 flex flex-col gap-3 text-sm">
            <li className="flex flex-col gap-1">
              <VerificationBadge status="learning" />
              <span className="text-muted-foreground">You opened the lesson.</span>
            </li>
            <li className="flex flex-col gap-1">
              <VerificationBadge status="theory_verified" />
              <span className="text-muted-foreground">You passed its checkpoint.</span>
            </li>
            <li className="flex flex-col gap-1">
              <VerificationBadge status="simulation_verified" />
              <span className="text-muted-foreground">Coming with the Circuit Lab.</span>
            </li>
          </ol>
        </aside>
      </div>
    </>
  );
}
