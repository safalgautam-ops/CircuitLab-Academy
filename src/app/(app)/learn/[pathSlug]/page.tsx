import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Clock } from "lucide-react";
import { LoadingBlock } from "@/components/loading-block";
import { StatusBadge } from "@/components/status-badge";
import { VerificationBadge } from "@/components/learning/verification-badge";
import { getCurrentUser } from "@/server/auth/session";
import { flattenLessons, getPathOutline, getProgressMap } from "@/server/learning/queries";

export async function generateMetadata({ params }: PageProps<"/learn/[pathSlug]">): Promise<Metadata> {
  const { pathSlug } = await params;
  const outline = await getPathOutline(pathSlug);
  return outline ? { title: outline.title, description: outline.summary } : { title: "Path not found" };
}

export default function PathPage({ params }: PageProps<"/learn/[pathSlug]">) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-8">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href="/learn" className="hover:underline">Learn</Link>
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

  const progress = user ? await getProgressMap(user.id, flattenLessons(outline).map((l) => l.id)) : null;

  return (
    <>
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{outline.title}</h1>
        <p className="max-w-prose text-muted-foreground">{outline.summary}</p>
        {!user && (
          <p className="text-sm">
            <Link href={`/sign-in?next=${encodeURIComponent(`/learn/${outline.slug}`)}`} className="font-medium underline underline-offset-4">
              Sign in
            </Link>{" "}
            to track your progress.
          </p>
        )}
      </header>

      {outline.status === "planned" || outline.courses.length === 0 ? (
        <p className="rounded-lg border border-dashed p-6 text-muted-foreground">This path is planned for a later phase.</p>
      ) : (
        outline.courses.map((course) => (
          <section key={course.slug} aria-labelledby={`course-${course.slug}`} className="flex flex-col gap-4">
            <div>
              <h2 id={`course-${course.slug}`} className="text-xl font-semibold">{course.title}</h2>
              <p className="text-sm text-muted-foreground">{course.summary}</p>
            </div>
            {course.modules.map((mod, moduleIndex) => (
              <div key={mod.slug} className="rounded-lg border">
                <h3 className="border-b px-4 py-3 font-medium">
                  <span className="text-muted-foreground">Module {moduleIndex + 1}: </span>
                  {mod.title}
                </h3>
                <ol className="divide-y">
                  {mod.lessons.map((lesson) => (
                    <li key={lesson.slug} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <Link href={`/learn/${outline.slug}/${lesson.slug}`} className="font-medium hover:underline">
                          {lesson.title}
                        </Link>
                        <p className="text-sm text-muted-foreground">{lesson.summary}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="size-3.5" aria-hidden="true" />
                          {lesson.estimatedMinutes} min
                        </span>
                        {lesson.reviewStatus === "draft" && <StatusBadge tone="warning">Draft</StatusBadge>}
                        {progress && <VerificationBadge status={progress.get(lesson.id) ?? "not_started"} />}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </section>
        ))
      )}
    </>
  );
}
