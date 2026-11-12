import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, Clock, ExternalLink } from "lucide-react";
import { CheckpointForm } from "@/components/lesson/checkpoint-form";
import { LessonBlocks } from "@/components/lesson/lesson-blocks";
import { LessonVisitTracker } from "@/components/lesson/lesson-visit-tracker";
import { LoadingBlock } from "@/components/loading-block";
import { StatusBadge } from "@/components/status-badge";
import { VerificationBadge } from "@/components/learning/verification-badge";
import { getCurrentUser } from "@/server/auth/session";
import { getLessonPage, getProgressMap } from "@/server/learning/queries";

export async function generateMetadata({ params }: PageProps<"/learn/[pathSlug]/[lessonSlug]">): Promise<Metadata> {
  const { pathSlug, lessonSlug } = await params;
  const lesson = await getLessonPage(pathSlug, lessonSlug);
  return lesson ? { title: lesson.title, description: lesson.summary } : { title: "Lesson not found" };
}

export default function LessonPage({ params }: PageProps<"/learn/[pathSlug]/[lessonSlug]">) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 p-4 sm:p-8">
      <Suspense fallback={<LoadingBlock label="Loading lesson" />}>
        <LessonContent params={params} />
      </Suspense>
    </div>
  );
}

async function LessonContent({ params }: { params: Promise<{ pathSlug: string; lessonSlug: string }> }) {
  const { pathSlug, lessonSlug } = await params;
  const [lesson, user] = await Promise.all([getLessonPage(pathSlug, lessonSlug), getCurrentUser()]);
  if (!lesson) notFound();

  const progress = user
    ? await getProgressMap(user.id, [lesson.id, ...lesson.prerequisites.map((p) => p.id)])
    : null;
  const status = progress?.get(lesson.id) ?? "not_started";
  const lessonPath = `/learn/${lesson.path.slug}/${lesson.slug}`;

  return (
    <>
      {user && <LessonVisitTracker lessonId={lesson.id} initialStatus={status} />}

      <header className="flex flex-col gap-3">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap gap-1">
            <li><Link href="/learn" className="hover:underline">Learn</Link> /</li>
            <li><Link href={`/learn/${lesson.path.slug}`} className="hover:underline">{lesson.path.title}</Link> /</li>
            <li aria-current="page">{lesson.module.title}</li>
          </ol>
        </nav>
        <h1 className="text-3xl font-semibold tracking-tight">{lesson.title}</h1>
        <p className="text-lg text-muted-foreground">{lesson.summary}</p>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="size-4" aria-hidden="true" /> {lesson.estimatedMinutes} min
          </span>
          {user ? (
            <VerificationBadge status={status} />
          ) : (
            <Link href={`/sign-in?next=${encodeURIComponent(lessonPath)}`} className="text-sm underline underline-offset-4">
              Sign in to track progress
            </Link>
          )}
        </div>
        {lesson.reviewStatus === "draft" && (
          <p className="flex flex-wrap items-center gap-2 text-sm">
            <StatusBadge tone="warning">Draft content</StatusBadge>
            <span className="text-muted-foreground">Pending technical review. Report anything that looks wrong.</span>
          </p>
        )}
      </header>

      <section aria-labelledby="objectives" className="rounded-lg border bg-muted/40 p-4">
        <h2 id="objectives" className="font-semibold">Learning objectives</h2>
        <ul className="mt-2 list-disc pl-6 text-sm leading-6">
          {lesson.objectives.map((o) => <li key={o}>{o}</li>)}
        </ul>
      </section>

      {lesson.prerequisites.length > 0 && (
        <section aria-labelledby="prerequisites" className="rounded-lg border p-4">
          <h2 id="prerequisites" className="font-semibold">Before this lesson</h2>
          <p className="mt-1 text-sm text-muted-foreground">Recommended, not required.</p>
          <ul className="mt-2 flex flex-col gap-2">
            {lesson.prerequisites.map((p) => (
              <li key={p.slug} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <Link href={`/learn/${lesson.path.slug}/${p.slug}`} className="font-medium hover:underline">{p.title}</Link>
                {progress && <VerificationBadge status={progress.get(p.id) ?? "not_started"} />}
              </li>
            ))}
          </ul>
        </section>
      )}

      <article aria-label="Lesson content">
        <LessonBlocks blocks={lesson.blocks} />
      </article>

      {lesson.resources.length > 0 && (
        <section aria-labelledby="resources">
          <h2 id="resources" className="text-xl font-semibold tracking-tight">References</h2>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            {lesson.resources.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium hover:underline">
                  {r.title}
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <span className="text-muted-foreground"> — {r.publisher}, {r.kind}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {lesson.assessment && (
        <CheckpointForm
          assessment={lesson.assessment}
          signedIn={Boolean(user)}
          signInHref={`/sign-in?next=${encodeURIComponent(lessonPath)}`}
        />
      )}

      <nav aria-label="Lesson navigation" className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:justify-between">
        {lesson.previous ? (
          <Link href={`/learn/${lesson.path.slug}/${lesson.previous.slug}`} className="inline-flex items-center gap-2 text-sm hover:underline">
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span><span className="sr-only">Previous lesson: </span>{lesson.previous.title}</span>
          </Link>
        ) : <span />}
        {lesson.next && (
          <Link href={`/learn/${lesson.path.slug}/${lesson.next.slug}`} className="inline-flex items-center gap-2 text-sm hover:underline sm:ml-auto">
            <span><span className="sr-only">Next lesson: </span>{lesson.next.title}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </>
  );
}
