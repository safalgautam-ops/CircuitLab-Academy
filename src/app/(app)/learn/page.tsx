import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowRight } from "lucide-react";
import { LoadingBlock } from "@/components/loading-block";
import { PageHeader } from "@/components/page-placeholder";
import { StatusBadge } from "@/components/status-badge";
import { listPaths } from "@/server/learning/queries";

export const metadata: Metadata = { title: "Learn" };

export default function LearnPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-8">
      <PageHeader title="Learn" description="Choose a learning path. Each path is a sequence of courses, modules and lessons." />
      <Suspense fallback={<LoadingBlock label="Loading learning paths" />}>
        <PathList />
      </Suspense>
    </div>
  );
}

async function PathList() {
  await connection();
  const paths = await listPaths();
  if (paths.length === 0) {
    return <p className="text-muted-foreground">No learning paths are available yet. Run <code>bun run db:seed</code> to load the curriculum.</p>;
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {paths.map((path) => (
        <li key={path.slug} className="flex flex-col gap-3 rounded-lg border p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold">
              {path.status === "available" ? (
                <Link href={`/learn/${path.slug}`} className="hover:underline focus-visible:underline">
                  {path.title}
                </Link>
              ) : (
                path.title
              )}
            </h2>
            {path.status === "available" ? (
              <StatusBadge tone="verified">{`${path.lessonCount} lessons`}</StatusBadge>
            ) : (
              <StatusBadge tone="neutral">Planned</StatusBadge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{path.summary}</p>
          {path.status === "available" && (
            <Link
              href={`/learn/${path.slug}`}
              className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              aria-label={`Open ${path.title}`}
            >
              Open path <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
