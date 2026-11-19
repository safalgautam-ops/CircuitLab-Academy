import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, BookOpen, CheckCircle2, ChevronLeft, Clock, Info, Layers } from "lucide-react";
import { PageHeader } from "@/components/design/page-header";
import { Meter } from "@/components/design/meter";
import { LoadingBlock } from "@/components/loading-block";
import { VerificationBadge } from "@/components/learning/verification-badge";
import { Button } from "@/components/ui/button";
import { hasTheoryVerification, type VerificationStatus } from "@/domain/learning/verification-status";
import { cn } from "@/lib/utils";
import { getCurrentUser } from "@/server/auth/session";
import { flattenLessons, getPathOutline, getProgressMap } from "@/server/learning/queries";

export async function generateMetadata({ params }: PageProps<"/learn/[pathSlug]">): Promise<Metadata> {
  const { pathSlug } = await params;
  const outline = await getPathOutline(pathSlug);
  return outline ? { title: outline.title, description: outline.summary } : { title: "Path not found" };
}

export default function PathPage({ params }: PageProps<"/learn/[pathSlug]">) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-8 sm:px-8 sm:py-10">
      <nav aria-label="Breadcrumb">
        <Link href="/learn" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ChevronLeft className="size-4" aria-hidden="true" /> Learn
        </Link>
      </nav>
      <Suspense fallback={<LoadingBlock label="Loading learning path" />}>
        <PathContent params={params} />
      </Suspense>
    </div>
  );
}

async function PathContent({ params }: { params: Promise<{ pathSlug: string }> }) {
  const { pathSlug } = await params;
  const [outline, user] = await Promise.all([getPathOutline(pathSlug), getCurrentUser()]);
  if (!outline) notFound();

  const lessons = flattenLessons(outline);
  const progress = user ? await getProgressMap(user.id, lessons.map((l) => l.id)) : null;
  const statusOf = (id: string): VerificationStatus => progress?.get(id) ?? "not_started";
  const verified = lessons.filter((l) => hasTheoryVerification(statusOf(l.id))).length;
  const next = lessons.find((l) => !hasTheoryVerification(statusOf(l.id))) ?? lessons[0];
  const totalMinutes = lessons.reduce((sum, l) => sum + l.estimatedMinutes, 0);
  const moduleCount = outline.courses.reduce((sum, c) => sum + c.modules.length, 0);
  const hasDrafts = lessons.some((l) => l.reviewStatus === "draft");

  if (outline.status === "planned" || outline.courses.length === 0) {
    return (
      <>
        <PageHeader eyebrow="Learning path" title={outline.title} description={outline.summary} />
        <p className="rounded-xl border border-dashed p-6 text-muted-foreground">This path is planned for a later phase.</p>
      </>
    );
  }

  const numberOf = new Map(lessons.map((l, i) => [l.id, i + 1]));

  return (
    <>
      <section className="surface-card grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_17rem]">
        <PageHeader eyebrow="Learning path" title={outline.title} description={outline.summary}>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground" aria-label="Path details">
            <li className="inline-flex items-center gap-1.5"><BookOpen className="size-4" aria-hidden="true" />{lessons.length} lessons</li>
            <li className="inline-flex items-center gap-1.5"><Layers className="size-4" aria-hidden="true" />{moduleCount} modules</li>
            <li className="inline-flex items-center gap-1.5"><Clock className="size-4" aria-hidden="true" />{totalMinutes} min total</li>
          </ul>
        </PageHeader>
        <div className="flex flex-col justify-end gap-4 md:border-l md:pl-6">
          {user ? (
            <Meter label="Theory verified" value={verified} max={lessons.length} />
          ) : (
            <p className="text-sm text-muted-foreground">
              <Link href={`/sign-in?next=${encodeURIComponent(`/learn/${outline.slug}`)}`} className="font-medium text-foreground underline underline-offset-4">
                Sign in
              </Link>{" "}
              to track your progress.
            </p>
          )}
          {next && (
            <Button asChild>
              <Link href={`/learn/${outline.slug}/${next.slug}`}>
                {verified === 0 ? "Start path" : verified === lessons.length ? "Review path" : "Continue"}{" "}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          )}
        </div>
      </section>

      {hasDrafts && (
        <p className="flex items-start gap-2.5 rounded-xl border border-status-warning/40 bg-status-warning/10 p-4 text-sm">
          <Info className="mt-0.5 size-4 shrink-0 text-status-warning" aria-hidden="true" />
          <span>
            <span className="font-medium">Draft content.</span> Lessons in this path are pending technical review.
          </span>
        </p>
      )}

      {outline.courses.map((course) => (
        <section key={course.slug} aria-labelledby={`course-${course.slug}`} className="flex flex-col gap-6">
          <div>
            <p className="eyebrow">Course</p>
            <h2 id={`course-${course.slug}`} className="mt-1 text-xl font-semibold tracking-tight">{course.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{course.summary}</p>
          </div>

          {course.modules.map((mod, moduleIndex) => (
            <div key={mod.slug} className="flex flex-col gap-3">
              <h3 className="flex items-baseline gap-2 text-sm font-semibold">
                <span className="font-mono text-xs text-muted-foreground">Module {moduleIndex + 1}</span>
                {mod.title}
              </h3>
              <ol className="surface-card divide-y overflow-hidden">
                {mod.lessons.map((lesson) => {
                  const status = statusOf(lesson.id);
                  const done = hasTheoryVerification(status);
                  return (
                    <li key={lesson.slug}>
                      <Link
                        href={`/learn/${outline.slug}/${lesson.slug}`}
                        aria-labelledby={`lesson-${lesson.slug}-title`}
                        aria-describedby={`lesson-${lesson.slug}-summary`}
                        className="group flex flex-col gap-3 p-4 transition-colors hover:bg-secondary/60 focus-visible:bg-secondary/60 focus-visible:outline-none sm:flex-row sm:items-center sm:gap-4 sm:px-5"
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex size-9 shrink-0 items-center justify-center rounded-full border font-mono text-sm",
                            done ? "border-status-verified/40 bg-status-verified/10 text-status-verified" : "bg-card text-muted-foreground",
                          )}
                        >
                          {done ? <CheckCircle2 className="size-4" /> : numberOf.get(lesson.id)}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span id={`lesson-${lesson.slug}-title`} className="block font-medium group-hover:underline">{lesson.title}</span>
                          <span id={`lesson-${lesson.slug}-summary`} className="block text-sm text-muted-foreground">{lesson.summary}</span>
                        </span>
                        <span className="flex items-center gap-3 sm:justify-end">
                          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="size-3.5" aria-hidden="true" />
                            {lesson.estimatedMinutes} min
                          </span>
                          {progress && <VerificationBadge status={status} />}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </section>
      ))}
    </>
  );
}
