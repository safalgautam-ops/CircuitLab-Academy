import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowRight, BookOpen, Clock, Layers } from "lucide-react";
import { PageHeader } from "@/components/design/page-header";
import { Meter } from "@/components/design/meter";
import { CircuitTraces } from "@/components/design/circuit-art";
import { LoadingBlock } from "@/components/loading-block";
import { PlannedOutline } from "@/components/learning/planned-outline";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { hasTheoryVerification } from "@/domain/learning/verification-status";
import { requireUser } from "@/server/auth/session";
import { getProgressMap, listPaths, type PathSummary } from "@/server/learning/queries";

export const metadata: Metadata = { title: "Learn" };

export default function LearnPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-8 sm:px-8 sm:py-10">
      <PageHeader
        eyebrow="Curriculum"
        title="Learn"
        description="Choose a learning path. Each path is a sequence of courses, modules and short lessons with checkpoints."
      />
      <Suspense fallback={<LoadingBlock label="Loading learning paths" />}>
        <PathList />
      </Suspense>
    </div>
  );
}

async function PathList() {
  await connection();
  const user = await requireUser("/learn");
  const paths = await listPaths();
  if (paths.length === 0) {
    return (
      <p className="text-muted-foreground">
        No learning paths are available yet. Run <code>bun run db:seed</code> to load the curriculum.
      </p>
    );
  }
  const progress = await getProgressMap(user.id);
  const available = paths.filter((p) => p.status === "available");
  const planned = paths.filter((p) => p.status === "planned");

  return (
    <>
      <section aria-labelledby="available-heading" className="flex flex-col gap-4">
        <h2 id="available-heading" className="eyebrow">Available now</h2>
        <ul className="flex flex-col gap-4">
          {available.map((path) => {
            const verified = path.lessonIds.filter((id) => hasTheoryVerification(progress.get(id) ?? "not_started")).length;
            return <FeaturedPath key={path.slug} path={path} verified={verified} />;
          })}
        </ul>
      </section>

      {planned.length > 0 && (
        <section aria-labelledby="planned-heading" className="flex flex-col gap-4">
          <div>
            <h2 id="planned-heading" className="eyebrow">Coming later, in recommended order</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Each path builds on the ones before it. Hardware Cybersecurity comes last, once you can program
              microcontrollers, talk to chips, read boards and use debugging tools.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {planned.map((path, index) => (
              <li key={path.slug} className="flex flex-col gap-2 rounded-xl border border-dashed bg-card/60 p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-medium">
                    <span className="mr-2 font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                    {path.title}
                  </h3>
                  <StatusBadge tone="neutral">Planned</StatusBadge>
                </div>
                <p className="text-sm text-muted-foreground">{path.summary}</p>
                {path.outline.length > 0 && (
                  <details className="group mt-auto border-t pt-3">
                    <summary className="focus-ring cursor-pointer rounded-sm text-sm font-medium">
                      Planned courses ({path.outline.length})
                    </summary>
                    <div className="mt-3">
                      <PlannedOutline courses={path.outline} compact />
                    </div>
                  </details>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

function FeaturedPath({ path, verified }: { path: PathSummary; verified: number }) {
  const href = `/learn/${path.slug}`;
  return (
    <li className="surface-card relative overflow-hidden">
      <CircuitTraces className="absolute -top-6 -right-10 hidden w-[24rem] text-brand-600/10 md:block" />
      <div className="relative grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_16rem] md:items-end">
        <div className="flex flex-col gap-3">
          <h3 className="text-2xl font-semibold tracking-tight">
            <Link href={href} className="focus-ring rounded-sm hover:underline">{path.title}</Link>
          </h3>
          <p className="max-w-xl text-muted-foreground">{path.summary}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground" aria-label="Path details">
            <li className="inline-flex items-center gap-1.5"><BookOpen className="size-4" aria-hidden="true" />{path.lessonCount} lessons</li>
            <li className="inline-flex items-center gap-1.5"><Clock className="size-4" aria-hidden="true" />{path.totalMinutes} min</li>
            <li className="inline-flex items-center gap-1.5"><Layers className="size-4" aria-hidden="true" />Checkpoint per lesson</li>
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <Meter label="Theory verified" value={verified} max={path.lessonCount} valueText={`${verified} of ${path.lessonCount}`} />
          <Button asChild>
            <Link href={href} aria-label={`Open ${path.title}`}>
              {verified ? "Continue path" : "Open path"} <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </li>
  );
}
