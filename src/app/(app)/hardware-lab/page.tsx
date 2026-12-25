import type { Metadata } from "next";
import { RequireUser } from "@/components/auth/require-user";
import { Binary, CircuitBoard, Cpu, FolderKanban, Trophy, type LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/design/page-header";
import { StatusBadge } from "@/components/status-badge";

export const metadata: Metadata = { title: "Hardware Hacking Lab" };

const areas: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "Virtual hardware labs", description: "Circuit diagrams, component identification, simulated connections and protocol exercises.", icon: CircuitBoard },
  { title: "Hands-on hardware labs", description: "Guided experiments using ESP32, STM32, UART adapters, flash programmers and logic analysers.", icon: Cpu },
  { title: "Firmware analysis labs", description: "Firmware extraction, filesystem analysis, binary inspection and reverse engineering.", icon: Binary },
  { title: "Hardware security challenges", description: "Identify interfaces, inspect firmware, investigate vulnerabilities and complete practical assessments.", icon: Trophy },
  { title: "Hardware projects", description: "Build tools, design PCBs, document projects and maintain a practical portfolio.", icon: FolderKanban },
];

export default function HardwareLabPage() {
  return (
    <RequireUser next="/hardware-lab">
      <HardwareLabPageContent />
    </RequireUser>
  );
}

function HardwareLabPageContent() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-8 sm:py-10">
      <PageHeader
        eyebrow="Practice"
        title="Hardware Hacking Lab"
        description="A practical environment for experimenting with embedded devices and hardware security, opened after the hardware foundation paths."
        actions={<StatusBadge tone="neutral">Planned for a later phase</StatusBadge>}
      />
      <section aria-labelledby="lab-areas" className="flex flex-col gap-4">
        <h2 id="lab-areas" className="text-lg font-semibold tracking-tight">Planned lab areas</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex flex-col gap-3 rounded-xl border border-dashed bg-card/60 p-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-medium">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </li>
          ))}
        </ul>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Hands-on labs stay within safe, low-voltage devices you own or are authorised to test.
        </p>
      </section>
    </div>
  );
}
