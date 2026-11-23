import { AlertTriangle, BookA, Brain, Calculator, History, Info, Lightbulb, ShieldAlert, ShieldCheck, Sigma, Terminal, type LucideIcon } from "lucide-react";
import type { LessonBlock } from "@/domain/learning/content-schema";
import { cn } from "@/lib/utils";
import { LessonDiagram } from "./diagrams";
import { headingId } from "./heading-id";
import { OhmsLawCalculator } from "./ohms-law-calculator";

const calloutStyles: Record<
  "info" | "warning" | "safety" | "application" | "history" | "security",
  { icon: LucideIcon; label: string; className: string }
> = {
  info: { icon: Info, label: "Note", className: "border-brand-200 bg-brand-50/70 [&_svg]:text-brand-700" },
  warning: { icon: AlertTriangle, label: "Caution", className: "border-status-warning/40 bg-status-warning/10 [&_svg]:text-status-warning" },
  safety: { icon: ShieldAlert, label: "Safety", className: "border-status-error/30 bg-status-error/5 [&_svg]:text-status-error" },
  application: { icon: Lightbulb, label: "In practice", className: "border-border bg-card shadow-card [&_svg]:text-brand-700" },
  history: { icon: History, label: "History", className: "border-border bg-secondary/60 [&_svg]:text-muted-foreground" },
  security: { icon: ShieldCheck, label: "Hardware security", className: "border-brand-200 bg-card shadow-card [&_svg]:text-brand-700" },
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
          {block.inWords && (
            <p className="border-t bg-secondary/40 px-4 py-3 text-[0.9375rem] leading-7">
              <span className="font-semibold">In words: </span>
              {block.inWords}
            </p>
          )}
        </figure>
      );
    case "key-terms":
      return (
        <section aria-label="New words" className="rounded-xl border bg-card p-4 text-base leading-7 shadow-card sm:p-5">
          <p className="flex items-center gap-2 font-semibold">
            <BookA className="size-4 text-brand-700" aria-hidden="true" />
            <span className="eyebrow">New words</span>
          </p>
          <dl className="mt-3 flex flex-col gap-3">
            {block.terms.map((t) => (
              <div key={t.term}>
                <dt className="font-semibold">{t.term}</dt>
                <dd className="text-foreground/85">{t.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>
      );
    case "diagram":
      return <LessonDiagram diagram={block.diagram} alt={block.alt} caption={block.caption} />;
    case "interactive":
      return <OhmsLawCalculator />;
    case "derivation":
      return (
        <section aria-label={`Derivation: ${block.title}`} className="surface-card overflow-hidden text-base leading-6">
          <p className="flex items-center gap-2 border-b bg-secondary/50 px-4 py-3 font-semibold sm:px-5">
            <Sigma className="size-4 text-brand-700" aria-hidden="true" />
            <span><span className="eyebrow mr-2 align-middle">Derivation</span>{block.title}</span>
          </p>
          <ol className="flex flex-col divide-y">
            {block.steps.map((step, i) => (
              <li key={i} className="grid gap-1 px-4 py-3 sm:grid-cols-[2rem_minmax(0,1fr)_minmax(0,1fr)] sm:items-baseline sm:gap-4 sm:px-5">
                <span className="font-mono text-xs text-muted-foreground" aria-hidden="true">{i + 1}</span>
                <span className="font-mono text-[0.9375rem] break-words">{step.expression}</span>
                <span className="text-sm text-muted-foreground">{step.reason}</span>
              </li>
            ))}
          </ol>
          <p className="border-t bg-brand-50/60 px-4 py-3 font-mono text-[0.9375rem] font-semibold sm:px-5">
            <span className="sr-only">Result: </span>
            {block.result}
          </p>
        </section>
      );
    case "table":
      return (
        <div className="surface-card overflow-x-auto">
          <table className="w-full text-left text-[0.9375rem] leading-6">
            <caption className="border-b px-4 py-2.5 text-left text-sm text-muted-foreground">{block.caption}</caption>
            <thead className="bg-secondary/50">
              <tr>
                {block.headers.map((h) => (
                  <th key={h} scope="col" className="px-4 py-2 font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className="px-4 py-2 font-mono">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "reasoning":
      return (
        <section aria-label={`Why it works: ${block.title}`} className="rounded-xl border border-brand-200 bg-brand-50/50 p-4 text-base leading-7 sm:p-5">
          <p className="flex items-center gap-2 font-semibold">
            <Brain className="size-4 text-brand-700" aria-hidden="true" />
            <span><span className="eyebrow mr-2 align-middle">Why it works</span>{block.title}</span>
          </p>
          <ol className="mt-3 flex flex-col gap-3">
            {block.points.map((point, i) => (
              <li key={i} className="flex gap-3">
                <span aria-hidden="true" className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-card font-mono text-xs text-brand-700 shadow-card">{i + 1}</span>
                <span>
                  <span className="font-medium">{point.claim}</span>{" "}
                  <span className="text-foreground/85">{point.explanation}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      );
    case "worked-example":
      return (
        <section aria-label={`Worked example: ${block.title}`} className="surface-card p-4 text-base leading-7 sm:p-5">
          <p className="flex items-center gap-2 font-semibold">
            <Calculator className="size-4 text-brand-700" aria-hidden="true" />
            <span><span className="eyebrow mr-2 align-middle">Worked example</span>{block.title}</span>
          </p>
          <p className="mt-2">{block.problem}</p>
          <ol className="mt-3 flex list-decimal flex-col gap-1 pl-6 font-mono text-[0.9375rem] leading-7">
            {block.steps.map((step, i) => <li key={i} className="pl-1">{step}</li>)}
          </ol>
          <p className="mt-3 rounded-lg border bg-brand-50/60 px-3 py-2 text-[0.9375rem]">
            <span className="font-semibold">Answer: </span>{block.answer}
          </p>
        </section>
      );
    case "code":
      return (
        <figure className="overflow-hidden rounded-xl border bg-[#0d1117] text-[#e6edf3] shadow-card">
          <figcaption className="flex items-center gap-2 border-b border-white/10 px-4 py-2 text-xs text-white/70">
            <Terminal className="size-3.5" aria-hidden="true" />
            <span className="font-mono">{block.filename ?? block.language}</span>
            {block.filename && <span className="ml-auto font-mono uppercase tracking-wide text-white/40">{block.language}</span>}
          </figcaption>
          <pre className="overflow-x-auto px-4 py-3 text-[0.85rem] leading-6">
            <code className="font-mono">{block.code}</code>
          </pre>
          {block.caption && <p className="border-t border-white/10 px-4 py-2 text-xs text-white/60">{block.caption}</p>}
        </figure>
      );
  }
}
