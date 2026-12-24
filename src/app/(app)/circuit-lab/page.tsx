import type { Metadata } from "next";
import { RequireUser } from "@/components/auth/require-user";
import { Battery, CircleDot, Minus, Play, RotateCcw, Save, ToggleLeft } from "lucide-react";
import { PageHeader } from "@/components/design/page-header";
import { StatusBadge } from "@/components/status-badge";

export const metadata: Metadata = { title: "Circuit Lab" };

const palette = [
  { name: "DC source", icon: Battery },
  { name: "Resistor", icon: CircleDot },
  { name: "Switch", icon: ToggleLeft },
  { name: "Wire", icon: Minus },
];

export default function CircuitLabPage() {
  return (
    <RequireUser next="/circuit-lab">
      <CircuitLabPageContent />
    </RequireUser>
  );
}

function CircuitLabPageContent() {
  return (
    // The engineering workspace uses the dark graphite/navy surface.
    <div className="dark flex flex-1 flex-col bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-8 sm:py-10">
        <PageHeader
          eyebrow="Build"
          title="Circuit Lab"
          description="Build supported DC circuits and inspect simulated measurements. Results will always be labelled as simulated."
          actions={<StatusBadge tone="neutral">Planned for a later phase</StatusBadge>}
        />

        <section aria-labelledby="workspace-preview" className="flex flex-col gap-3">
          <h2 id="workspace-preview" className="text-sm font-medium text-muted-foreground">
            Workspace preview — the editor is not available yet
          </h2>
          <div aria-hidden="true" className="overflow-hidden rounded-xl border bg-card shadow-raised">
            <div className="flex items-center justify-between gap-3 border-b px-4 py-2.5">
              <span className="font-mono text-xs text-muted-foreground">untitled-circuit</span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                {[Play, RotateCcw, Save].map((Icon, i) => (
                  <span key={i} className="flex size-7 items-center justify-center rounded-md border">
                    <Icon className="size-3.5" />
                  </span>
                ))}
              </span>
            </div>
            <div className="grid min-h-[22rem] grid-cols-1 md:grid-cols-[12rem_1fr_13rem]">
              <div className="hidden flex-col gap-1.5 border-r p-3 md:flex">
                <p className="eyebrow mb-1">Components</p>
                {palette.map(({ name, icon: Icon }) => (
                  <span key={name} className="flex items-center gap-2 rounded-md border px-2.5 py-2 text-xs text-muted-foreground">
                    <Icon className="size-3.5" /> {name}
                  </span>
                ))}
              </div>
              <div className="bg-dot-grid relative flex items-center justify-center p-6">
                <svg viewBox="0 0 320 160" className="w-full max-w-sm fill-none stroke-current text-muted-foreground/70" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M40 30 H120 M200 30 H280 V130 H40 V88 M40 72 V30" />
                  <path d="M120 30 h8 l5 -8 l10 16 l10 -16 l10 16 l10 -16 l10 16 l5 -8 h12" />
                  <line x1="24" y1="72" x2="56" y2="72" strokeWidth={2.5} />
                  <line x1="32" y1="88" x2="48" y2="88" strokeWidth={4} />
                </svg>
              </div>
              <div className="hidden flex-col gap-3 border-l p-3 md:flex">
                <p className="eyebrow">Measurements</p>
                {["Node voltage", "Branch current", "Power"].map((m) => (
                  <div key={m} className="rounded-md border px-2.5 py-2">
                    <p className="text-[0.6875rem] text-muted-foreground">{m}</p>
                    <p className="font-mono text-sm text-muted-foreground">—</p>
                  </div>
                ))}
                <p className="mt-auto text-[0.6875rem] text-muted-foreground">Simulated values, not physical measurements.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
