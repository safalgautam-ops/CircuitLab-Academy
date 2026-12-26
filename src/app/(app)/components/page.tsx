import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Box, Cable, Grid3x3, Search, SearchX } from "lucide-react";
import { RequireUser } from "@/components/auth/require-user";
import { ComponentSymbol } from "@/components/catalog/component-symbol";
import { EmptyState } from "@/components/design/empty-state";
import { PageHeader } from "@/components/design/page-header";
import { LoadingBlock } from "@/components/loading-block";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { catalogQuerySchema, componentCategories, type CatalogQuery, type ComponentEntry } from "@/domain/components/component-schema";
import { cn } from "@/lib/utils";
import { allComponents, listComponents } from "@/server/components/catalog";

export const metadata: Metadata = { title: "Components" };

export default function ComponentsPage({ searchParams }: PageProps<"/components">) {
  return (
    <RequireUser next="/components">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-8 sm:py-10">
        <PageHeader
          eyebrow="Explore"
          title="Components"
          description="Real parts you will meet on the bench and inside devices. Turn each one in 3D, click any part of it to learn what it does, and read its pins, key values and datasheet."
        />
        <Suspense fallback={<LoadingBlock label="Loading components" />}>
          <Catalog searchParams={searchParams} />
        </Suspense>
      </div>
    </RequireUser>
  );
}

function hrefFor(query: CatalogQuery): string {
  const params = new URLSearchParams();
  if (query.q) params.set("q", query.q);
  if (query.category) params.set("category", query.category);
  const s = params.toString();
  return s ? `/components?${s}` : "/components";
}

async function Catalog({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = await searchParams;
  const query = catalogQuerySchema.parse({
    q: typeof raw.q === "string" ? raw.q : "",
    category: typeof raw.category === "string" ? raw.category : undefined,
  });
  const results = listComponents(query);
  const total = allComponents().length;

  return (
    <div className="flex flex-col gap-6">
      <form action="/components" role="search" className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="component-search" className="sr-only">
          Search components
        </label>
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            id="component-search"
            name="q"
            type="search"
            defaultValue={query.q}
            maxLength={80}
            placeholder="Search by name, part number or use, e.g. LED, 2N3904, firmware"
            className="h-10 pl-9"
          />
        </div>
        {query.category && <input type="hidden" name="category" value={query.category} />}
        <Button type="submit" className="h-10">Search</Button>
      </form>

      <nav aria-label="Filter by category">
        <ul className="flex flex-wrap gap-2">
          {[{ id: undefined, label: "All" }, ...componentCategories].map((c) => {
            const active = query.category === c.id;
            return (
              <li key={c.label}>
                <Link
                  href={hrefFor({ q: query.q, category: c.id })}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex rounded-full border px-3 py-1.5 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    active ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-brand-200 hover:bg-brand-50",
                  )}
                >
                  {c.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {results.length === total ? `${total} components` : `${results.length} of ${total} components`}
        {query.q && ` matching “${query.q}”`}
      </p>

      {results.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No components match"
          actions={
            <Button asChild variant="outline">
              <Link href="/components">Show all components</Link>
            </Button>
          }
        >
          Try a shorter search, another name for the part, or a different category.
        </EmptyState>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((c) => (
            <li key={c.slug}>
              <ComponentCard entry={c} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ComponentCard({ entry }: { entry: ComponentEntry }) {
  const category = componentCategories.find((c) => c.id === entry.category)!.label;
  const Fallback = entry.slug === "breadboard" ? Grid3x3 : entry.slug === "jumper-wire" ? Cable : Box;
  return (
    <Link
      href={`/components/${entry.slug}`}
      className="group flex h-full flex-col gap-4 rounded-2xl border bg-card p-5 shadow-card transition-colors hover:border-brand-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <div className="bg-dot-grid flex h-24 items-center justify-center rounded-xl border bg-secondary/40 px-6">
        {entry.symbol ? (
          <ComponentSymbol symbol={entry.symbol} className="h-20 w-full max-w-44 fill-none stroke-current text-foreground/80" />
        ) : (
          <Fallback className="size-9 text-muted-foreground" aria-hidden="true" />
        )}
      </div>
      <div className="flex flex-col gap-1">
        <p className="eyebrow">{category}</p>
        <h2 className="font-semibold tracking-tight group-hover:text-brand-700">{entry.name}</h2>
        <p className="text-sm text-muted-foreground text-pretty">{entry.summary}</p>
      </div>
      <p className="mt-auto text-xs text-muted-foreground">
        {entry.anatomy.length} parts to explore · {entry.examplePart}
      </p>
    </Link>
  );
}
