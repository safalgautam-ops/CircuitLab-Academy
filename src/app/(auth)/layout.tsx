import { CheckCircle2 } from "lucide-react";
import { CircuitTraces } from "@/components/design/circuit-art";
import { Brand } from "@/components/layout/brand";

const benefits = [
  "Lessons with objectives, worked examples and interactive tools",
  "Checkpoints graded on the server, so progress means understanding",
  "Your verified progress saved across devices",
] as const;

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_minmax(0,34rem)]">
      <div className="flex flex-col">
        <header className="flex h-16 items-center px-4 sm:px-8">
          <Brand />
        </header>
        <main id="main-content" tabIndex={-1} className="flex flex-1 items-start justify-center px-4 pt-8 pb-16 outline-none sm:items-center sm:pt-0">
          <div className="w-full max-w-sm">{children}</div>
        </main>
      </div>

      <aside aria-label="About CircuitLab Academy" className="dark relative hidden overflow-hidden bg-background text-foreground lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="bg-dot-grid absolute inset-0 opacity-60" />
        <CircuitTraces className="absolute -right-24 top-24 w-[36rem] text-brand-500/30" />
        <p className="eyebrow relative">CircuitLab Academy</p>
        <div className="relative flex flex-col gap-6">
          <p className="text-3xl font-semibold tracking-tight text-balance">
            Theory, simulation and the workbench — connected.
          </p>
          <ul className="flex flex-col gap-3">
            {benefits.map((b) => (
              <li key={b} className="flex gap-3 text-sm text-muted-foreground">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-muted-foreground">Low-voltage, safety-first learning.</p>
      </aside>
    </div>
  );
}
