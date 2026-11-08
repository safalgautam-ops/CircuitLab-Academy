import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BookOpen, ChevronRight, ExternalLink, FlaskConical, Grid3x3, Cable } from "lucide-react";
import { RequireUser } from "@/components/auth/require-user";
import { ComponentSymbol } from "@/components/catalog/component-symbol";
import { ComponentExplorer } from "@/components/component-3d/component-explorer";
import { LessonBlocks } from "@/components/lesson/lesson-blocks";
import { LoadingBlock } from "@/components/loading-block";
import { StatusBadge } from "@/components/status-badge";
import { componentCategories, type ComponentEntry } from "@/domain/components/component-schema";
import { getCurrentUser } from "@/server/auth/session";
import { allComponents, getComponent, lessonLinks } from "@/server/components/catalog";

export function generateStaticParams() {
  return allComponents().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!(await getCurrentUser())) return { title: "Sign in" };
  const entry = getComponent(slug);
  return entry ? { title: entry.name, description: entry.summary } : { title: "Component not found" };
}

export default function ComponentPage({ params }: PageProps<"/components/[slug]">) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
      <Suspense fallback={<LoadingBlock label="Loading component" />}>
        <Gate params={params} />
      </Suspense>
    </div>
  );
}

async function Gate({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <RequireUser next={`/components/${slug}`}>
      <ComponentDetail slug={slug} />
    </RequireUser>
  );
}

const basisLabel = {
  datasheet: "Datasheet",
  standard: "Standard",
  reference: "Reference",
  definition: "By definition",
  varies: "Varies by part",
} as const;

const kindLabel = { standard: "Standard", reference: "Reference", datasheet: "Datasheet", textbook: "Textbook", video: "Video" } as const;

function SymbolOrIcon({ entry }: { entry: ComponentEntry }) {
  if (entry.symbol) return <ComponentSymbol symbol={entry.symbol} />;
  const Icon = entry.slug === "jumper-wire" ? Cable : Grid3x3;
  return <Icon className="mx-auto size-10 text-muted-foreground" aria-label={`${entry.name} has no schematic symbol`} />;
}

function ComponentDetail({ slug }: { slug: string }) {
  const entry = getComponent(slug);
  if (!entry) notFound();
  const category = componentCategories.find((c) => c.id === entry.category)!;
  const lessons = lessonLinks(entry.lessons);
  const sourceTitle = (id?: string) => entry.sources.find((s) => s.id === id);

  return (
    <article className="flex flex-col gap-10">
      <header className="flex flex-col gap-4">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1">
            <li><Link href="/components" className="hover:text-foreground">Components</Link></li>
            <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
            <li><Link href={`/components?category=${category.id}`} className="hover:text-foreground">{category.label}</Link></li>
            <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
            <li aria-current="page" className="text-foreground">{entry.name}</li>
          </ol>
        </nav>
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{entry.name}</h1>
        <p className="max-w-3xl text-lg text-muted-foreground text-pretty">{entry.summary}</p>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">Example part: {entry.examplePart}</span>
          {entry.reviewStatus === "draft" && <StatusBadge tone="warning">Draft content</StatusBadge>}
          {entry.circuitLab === "planned" && <StatusBadge tone="neutral">Coming to Circuit Lab</StatusBadge>}
        </div>
      </header>

      <ComponentExplorer name={entry.name} model={entry.model} anatomy={entry.anatomy} fallback={<SymbolOrIcon entry={entry} />} />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="flex min-w-0 max-w-3xl flex-col gap-10">
          <section aria-labelledby="learn-heading">
            <h2 id="learn-heading" className="sr-only">About the {entry.name}</h2>
            <LessonBlocks blocks={entry.blocks} />
          </section>

          {entry.terminals.length > 0 && (
            <section aria-labelledby="pins-heading" className="flex flex-col gap-3">
              <h2 id="pins-heading" className="text-2xl font-semibold tracking-tight">Pins and terminals</h2>
              <div className="overflow-x-auto rounded-xl border">
                <table className="w-full text-left text-sm">
                  <thead className="bg-secondary/60 text-xs tracking-wide text-muted-foreground uppercase">
                    <tr>
                      <th scope="col" className="px-4 py-2.5 font-medium">Pin</th>
                      <th scope="col" className="px-4 py-2.5 font-medium">Role</th>
                      <th scope="col" className="px-4 py-2.5 font-medium">How to find it</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {entry.terminals.map((t) => (
                      <tr key={t.name}>
                        <th scope="row" className="px-4 py-3 font-semibold whitespace-nowrap">{t.name}</th>
                        <td className="px-4 py-3">{t.role}</td>
                        <td className="px-4 py-3 text-muted-foreground">{t.identify}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <section aria-labelledby="props-heading" className="flex flex-col gap-3">
            <h2 id="props-heading" className="text-2xl font-semibold tracking-tight">Key values</h2>
            <p className="text-sm text-muted-foreground">
              Values marked Datasheet are quoted from the linked datasheet for the example part. Other parts of the same type
              can differ, so always check the datasheet for the exact part you use.
            </p>
            <dl className="divide-y rounded-xl border">
              {entry.properties.map((p) => {
                const source = sourceTitle(p.sourceId);
                return (
                  <div key={p.label} className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-4">
                    <dt className="text-sm font-medium">{p.label}</dt>
                    <dd className="flex flex-col gap-1 text-sm">
                      <span className="font-semibold">{p.value}</span>
                      {p.note && <span className="text-muted-foreground">{p.note}</span>}
                      <span className="text-xs text-muted-foreground">
                        {basisLabel[p.basis]}
                        {source && (
                          <>
                            {": "}
                            <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">
                              {source.publisher}
                            </a>
                          </>
                        )}
                      </span>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </section>
        </div>

        <aside className="flex flex-col gap-6">
          <section aria-labelledby="symbol-heading" className="surface-card bg-dot-grid flex flex-col gap-3 p-5">
            <h2 id="symbol-heading" className="eyebrow">Schematic symbol</h2>
            <SymbolOrIcon entry={entry} />
          </section>

          {lessons.length > 0 && (
            <section aria-labelledby="lessons-heading" className="surface-card flex flex-col gap-3 p-5">
              <h2 id="lessons-heading" className="eyebrow">Learn more in these lessons</h2>
              <ul className="flex flex-col gap-2 text-sm">
                {lessons.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex items-start gap-2 hover:text-brand-700">
                      <BookOpen className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                      {l.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="sources-heading" className="surface-card flex flex-col gap-3 p-5">
            <h2 id="sources-heading" className="eyebrow">Sources and datasheets</h2>
            <ul className="flex flex-col gap-3 text-sm">
              {entry.sources.map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-2">
                    <ExternalLink className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <span>
                      <span className="block group-hover:text-brand-700">{s.title}</span>
                      <span className="block text-xs text-muted-foreground">
                        {kindLabel[s.kind]} · {s.publisher}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {entry.circuitLab === "planned" && (
            <p className="flex items-start gap-2 text-sm text-muted-foreground">
              <FlaskConical className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              This part will be available to place and simulate in Circuit Lab.
            </p>
          )}
        </aside>
      </div>
    </article>
  );
}
