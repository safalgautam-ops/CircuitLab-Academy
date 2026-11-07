import type { LessonBlock } from "@/domain/learning/content-schema";
import { headingId } from "./heading-id";

export type OutlineItem = { id: string; label: string };

export function buildOutline(blocks: LessonBlock[], extras: { videos?: boolean; resources: boolean; checkpoint: boolean }): OutlineItem[] {
  const items: OutlineItem[] = [{ id: "objectives", label: "Learning objectives" }];
  for (const b of blocks) if (b.type === "heading") items.push({ id: headingId(b.text), label: b.text });
  if (extras.videos) items.push({ id: "videos", label: "Watch" });
  if (extras.resources) items.push({ id: "resources", label: "References" });
  if (extras.checkpoint) items.push({ id: "checkpoint", label: "Checkpoint" });
  return items;
}

/** In-page navigation. Plain anchor links: works without JavaScript. */
export function LessonOutline({ items, variant }: { items: OutlineItem[]; variant: "rail" | "collapsible" }) {
  const list = (
    <ol className="flex flex-col gap-0.5 border-l text-sm">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="-ml-px block border-l border-transparent py-1 pl-3 text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );

  if (variant === "collapsible") {
    return (
      <details className="surface-card group p-4 xl:hidden">
        <summary className="cursor-pointer list-none text-sm font-medium marker:hidden [&::-webkit-details-marker]:hidden">
          <span className="flex items-center justify-between">
            On this page
            <span aria-hidden="true" className="text-muted-foreground transition-transform group-open:rotate-90">›</span>
          </span>
        </summary>
        <nav aria-label="On this page" className="mt-3">{list}</nav>
      </details>
    );
  }
  return (
    <nav aria-label="On this page">
      <p className="eyebrow mb-3">On this page</p>
      {list}
    </nav>
  );
}
