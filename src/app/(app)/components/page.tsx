import type { Metadata } from "next";
import { RequireUser } from "@/components/auth/require-user";
import { Battery, Cable, CircleDot, Grid3x3, Lightbulb, ToggleLeft, type LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/design/page-header";
import { StatusBadge } from "@/components/status-badge";

export const metadata: Metadata = { title: "Components" };

const planned: { name: string; category: string; icon: LucideIcon }[] = [
  { name: "Fixed resistor", category: "Passive", icon: CircleDot },
  { name: "LED (5 mm)", category: "Optoelectronics", icon: Lightbulb },
  { name: "Battery cell", category: "Sources", icon: Battery },
  { name: "Push-button switch", category: "Switches", icon: ToggleLeft },
  { name: "Jumper wire", category: "Prototyping", icon: Cable },
  { name: "Solderless breadboard", category: "Prototyping", icon: Grid3x3 },
];

export default function ComponentsPage() {
  return (
    <RequireUser next="/components">
      <ComponentsPageContent />
    </RequireUser>
  );
}

function ComponentsPageContent() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-8 sm:py-10">
      <PageHeader
        eyebrow="Explore"
        title="Components"
        description="Electronic components with pinouts, properties, schematic symbols and datasheet references."
        actions={<StatusBadge tone="neutral">Planned for a later phase</StatusBadge>}
      />
      <section aria-labelledby="planned-catalog" className="flex flex-col gap-4">
        <div>
          <h2 id="planned-catalog" className="text-lg font-semibold tracking-tight">Planned starter catalog</h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            The first components will match the parts used in the DC lessons and Circuit Lab. Specifications will cite
            manufacturer datasheets; values that vary by part will be labelled as such.
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {planned.map(({ name, category, icon: Icon }) => (
            <li key={name} className="flex items-center gap-4 rounded-xl border border-dashed bg-card/60 p-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-medium">{name}</span>
                <span className="block text-xs text-muted-foreground">{category}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
