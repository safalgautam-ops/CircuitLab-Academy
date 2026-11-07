import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, BookMarked, CheckCircle2, ChevronRight, Clock, ExternalLink, PlayCircle, Target } from "lucide-react";
import { CheckpointForm } from "@/components/lesson/checkpoint-form";
import { LessonBlocks } from "@/components/lesson/lesson-blocks";
import { buildOutline, LessonOutline } from "@/components/lesson/lesson-outline";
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
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
      <Suspense fallback={<div className="max-w-3xl"><LoadingBlock label="Loading lesson" /></div>}>
        <LessonContent params={params} />
      </Suspense>
    </div>
  );
}

const kindLabel = { standard: "Standard", reference: "Reference", datasheet: "Datasheet", textbook: "Textbook", video: "Video" } as const;

async function LessonContent({ params }: { params: Promise<{ pathSlug: string; lessonSlug: string }> }) {
  const { pathSlug, lessonSlug } = await params;
  const [lesson, user] = await Promise.all([getLessonPage(pathSlug, lessonSlug), getCurrentUser()]);
  if (!lesson) notFound();

  const progress = user ? await getProgressMap(user.id, [lesson.id, ...lesson.prerequisites.map((p) => p.id)]) : null;
  const status = progress?.get(lesson.id) ?? "not_started";
  const lessonPath = `/learn/${lesson.path.slug}/${lesson.slug}`;
  const signInHref = `/sign-in?next=${encodeURIComponent(lessonPath)}`;
  const videos = lesson.resources.filter((r) => r.kind === "video");
  const references = lesson.resources.filter((r) => r.kind !== "video");
  const outline = buildOutline(lesson.blocks, {
    videos: videos.length > 0,
    resources: references.length > 0,
    checkpoint: Boolean(lesson.assessment),
  });

  return (
    <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_15rem]">
      {user && <LessonVisitTracker lessonId={lesson.id} initialStatus={status} />}

      <div className="flex min-w-0 max-w-3xl flex-col gap-8">
        <header className="flex flex-col gap-4">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1">
              <li><Link href="/learn" className="hover:text-foreground">Learn</Link></li>
              <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
              <li><Link href={`/learn/${lesson.path.slug}`} className="hover:text-foreground">{lesson.path.title}</Link></li>
              <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
              <li aria-current="page" className="text-foreground">{lesson.module.title}</li>
            </ol>
          </nav>
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{lesson.title}</h1>
          <p className="text-lg text-muted-foreground text-pretty">{lesson.summary}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Clock className="size-4" aria-hidden="true" /> {lesson.estimatedMinutes} min
            </span>
            {lesson.assessment && (
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <CheckCircle2 className="size-4" aria-hidden="true" /> {lesson.assessment.questions.length}-question checkpoint
              </span>
            )}
            {user ? (
              <VerificationBadge status={status} />
            ) : (
              <Link href={signInHref} className="font-medium underline underline-offset-4">Sign in to track progress</Link>
            )}
          </div>
          {lesson.reviewStatus === "draft" && (
            <p className="flex flex-wrap items-center gap-2 text-sm">
              <StatusBadge tone="warning">Draft content</StatusBadge>
              <span className="text-muted-foreground">Pending technical review. Report anything that looks wrong.</span>
            </p>
          )}
        </header>

        <LessonOutline items={outline} variant="collapsible" />

        <section aria-labelledby="objectives" className="surface-card scroll-mt-24 p-5 sm:p-6">
          <h2 id="objectives" className="flex items-center gap-2 font-semibold">
            <Target className="size-4 text-brand-600" aria-hidden="true" /> Learning objectives
          </h2>
          <ul className="mt-3 flex flex-col gap-2 text-[0.9375rem] leading-6">
            {lesson.objectives.map((o) => (
              <li key={o} className="flex gap-2.5">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                {o}
              </li>
            ))}
          </ul>
          {lesson.prerequisites.length > 0 && (
            <div className="mt-5 border-t pt-4" aria-labelledby="prerequisites">
              <h3 id="prerequisites" className="text-sm font-medium">Before this lesson</h3>
              <p className="text-xs text-muted-foreground">Recommended, not required.</p>
              <ul className="mt-2 flex flex-col gap-2">
                {lesson.prerequisites.map((p) => (
                  <li key={p.slug} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <Link href={`/learn/${lesson.path.slug}/${p.slug}`} className="font-medium hover:underline">{p.title}</Link>
                    {progress && <VerificationBadge status={progress.get(p.id) ?? "not_started"} />}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <article aria-label="Lesson content">
          <LessonBlocks blocks={lesson.blocks} />
        </article>

        {videos.length > 0 && (
          <section aria-labelledby="videos" className="scroll-mt-24">
            <h2 id="videos" className="text-2xl font-semibold tracking-tight">Watch</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Videos from established educators and electronics channels that explain or demonstrate this topic. They open on YouTube.
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {videos.map((v) => (
                <li key={v.url}>
                  <a
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card focus-ring group flex h-full gap-3 p-4 transition-shadow hover:shadow-raised"
                  >
                    <PlayCircle className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-sm font-medium group-hover:underline">
                        {v.title}
                        <span className="sr-only"> (video, opens YouTube in a new tab)</span>
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">{v.publisher} · YouTube</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {references.length > 0 && (
          <section aria-labelledby="resources" className="scroll-mt-24">
            <h2 id="resources" className="flex items-center gap-2 text-2xl font-semibold tracking-tight">References</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {references.map((r) => (
                <li key={r.url}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card focus-ring group flex h-full gap-3 p-4 transition-shadow hover:shadow-raised"
                  >
                    <BookMarked className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-sm font-medium group-hover:underline">
                        {r.title}
                        <ExternalLink className="ml-1 inline size-3.5 align-[-2px] text-muted-foreground" aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">{r.publisher} · {kindLabel[r.kind]}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {lesson.assessment && (
          <div id="checkpoint" className="scroll-mt-24">
            <CheckpointForm assessment={lesson.assessment} signedIn={Boolean(user)} signInHref={signInHref} />
          </div>
        )}

        <nav aria-label="Lesson navigation" className="grid gap-3 border-t pt-6 sm:grid-cols-2">
          {lesson.previous ? (
            <Link href={`/learn/${lesson.path.slug}/${lesson.previous.slug}`} className="surface-card focus-ring group flex flex-col gap-1 p-4 hover:shadow-raised">
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><ArrowLeft className="size-3.5" aria-hidden="true" /> Previous</span>
              <span className="font-medium group-hover:underline"><span className="sr-only">Previous lesson: </span>{lesson.previous.title}</span>
            </Link>
          ) : <span className="hidden sm:block" />}
          {lesson.next && (
            <Link href={`/learn/${lesson.path.slug}/${lesson.next.slug}`} className="surface-card focus-ring group flex flex-col items-end gap-1 p-4 text-right hover:shadow-raised">
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">Next <ArrowRight className="size-3.5" aria-hidden="true" /></span>
              <span className="font-medium group-hover:underline"><span className="sr-only">Next lesson: </span>{lesson.next.title}</span>
            </Link>
          )}
        </nav>
      </div>

      <aside className="hidden xl:block">
        <div className="sticky top-10 flex flex-col gap-6">
          <LessonOutline items={outline} variant="rail" />
          <div className="surface-card flex flex-col gap-2 p-4 text-sm">
            <p className="eyebrow">Your status</p>
            {user ? <VerificationBadge status={status} /> : <Link href={signInHref} className="font-medium underline underline-offset-4">Sign in to track</Link>}
            {lesson.assessment && (
              <a href="#checkpoint" className="mt-1 inline-flex items-center gap-1 font-medium text-brand-700 hover:underline">
                Go to checkpoint <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
