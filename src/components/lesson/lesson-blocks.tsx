import { AlertTriangle, Info, ShieldAlert, type LucideIcon } from "lucide-react";
import type { LessonBlock } from "@/domain/learning/content-schema";
import { cn } from "@/lib/utils";
import { LessonDiagram } from "./diagrams";
import { headingId } from "./heading-id";
import { OhmsLawCalculator } from "./ohms-law-calculator";

const calloutStyles: Record<"info" | "warning" | "safety", { icon: LucideIcon; label: string; className: string }> = {
  info: { icon: Info, label: "Note", className: "border-brand-200 bg-brand-50/70 [&_svg]:text-brand-700" },
  warning: { icon: AlertTriangle, label: "Caution", className: "border-status-warning/40 bg-status-warning/10 [&_svg]:text-status-warning" },
  safety: { icon: ShieldAlert, label: "Safety", className: "border-status-error/30 bg-status-error/5 [&_svg]:text-status-error" },
};

/** Renders validated lesson blocks as plain React elements — no HTML injection. */
export function LessonBlocks({ blocks }: { blocks: LessonBlock[] }) {
  return (
    <div className="flex flex-col gap-5 text-[1.0625rem] leading-8">
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  );
}

function Block({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case "heading":
      return (
        <h2 id={headingId(block.text)} className="mt-6 scroll-mt-24 text-2xl font-semibold tracking-tight">
          {block.text}
        </h2>
      );
    case "paragraph":
      return <p className="text-pretty">{block.text}</p>;
    case "list": {
      const List = block.style === "numbered" ? "ol" : "ul";
      return (
        <List className={cn("flex flex-col gap-1 pl-6", block.style === "numbered" ? "list-decimal" : "list-disc")}>
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </List>
      );
    }
    case "callout": {
      const { icon: Icon, label, className } = calloutStyles[block.tone];
      return (
        <aside className={cn("flex gap-3 rounded-xl border p-4 leading-6 sm:p-5", className)} aria-label={`${label}: ${block.title}`}>
          <Icon className="mt-1 size-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">
              <span className="sr-only">{label}: </span>
              {block.title}
            </p>
            <p className="mt-1 text-[0.9375rem] text-foreground/85">{block.text}</p>
          </div>
        </aside>
      );
    }
    case "equation":
      return (
        <figure className="surface-card overflow-hidden">
          <p className="border-b bg-brand-50/60 px-4 py-5 text-center font-mono text-xl tracking-tight sm:text-2xl" aria-label={`Equation: ${block.expression}`}>
            {block.expression}
          </p>
          <figcaption className="px-4 pt-3 text-center text-sm leading-6 text-muted-foreground">{block.description}</figcaption>
          <table className="mx-auto my-3 text-sm leading-6">
            <caption className="sr-only">Variables</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Symbol</th>
                <th scope="col">Meaning</th>
                <th scope="col">Unit</th>
              </tr>
            </thead>
            <tbody>
              {block.variables.map((v) => (
                <tr key={v.symbol}>
                  <th scope="row" className="pr-3 text-right font-mono font-medium">{v.symbol}</th>
                  <td className="pr-3">{v.meaning}</td>
                  <td className="text-muted-foreground">{v.unit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      );
    case "diagram":
      return <LessonDiagram diagram={block.diagram} alt={block.alt} caption={block.caption} />;
    case "interactive":
      return <OhmsLawCalculator />;
  }
}
