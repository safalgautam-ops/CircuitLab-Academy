import { AlertTriangle, Info, ShieldAlert, type LucideIcon } from "lucide-react";
import type { LessonBlock } from "@/domain/learning/content-schema";
import { cn } from "@/lib/utils";
import { LessonDiagram } from "./diagrams";
import { OhmsLawCalculator } from "./ohms-law-calculator";

const calloutStyles: Record<"info" | "warning" | "safety", { icon: LucideIcon; label: string; className: string }> = {
  info: { icon: Info, label: "Note", className: "border-primary/30 bg-primary/5" },
  warning: { icon: AlertTriangle, label: "Caution", className: "border-status-warning/40 bg-status-warning/10" },
  safety: { icon: ShieldAlert, label: "Safety", className: "border-status-error/40 bg-status-error/5" },
};

/** Renders validated lesson blocks as plain React elements — no HTML injection. */
export function LessonBlocks({ blocks }: { blocks: LessonBlock[] }) {
  return (
    <div className="flex flex-col gap-4 leading-7">
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  );
}

function Block({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case "heading":
      return <h2 className="mt-6 text-xl font-semibold tracking-tight">{block.text}</h2>;
    case "paragraph":
      return <p>{block.text}</p>;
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
        <aside className={cn("flex gap-3 rounded-lg border p-4", className)} aria-label={`${label}: ${block.title}`}>
          <Icon className="mt-1 size-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">
              <span className="sr-only">{label}: </span>
              {block.title}
            </p>
            <p className="mt-1 text-sm">{block.text}</p>
          </div>
        </aside>
      );
    }
    case "equation":
      return (
        <figure className="rounded-lg border bg-muted/40 p-4">
          <p className="text-center font-mono text-lg" aria-label={`Equation: ${block.expression}`}>
            {block.expression}
          </p>
          <figcaption className="mt-2 text-center text-sm text-muted-foreground">{block.description}</figcaption>
          <table className="mx-auto mt-3 text-sm">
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
