import type { Metadata } from "next";
import { PageHeader, PlannedSection } from "@/components/page-placeholder";

export const metadata: Metadata = { title: "Circuit Lab" };

export default function CircuitLabPage() {
  return (
    // The engineering workspace uses the dark graphite/navy surface.
    <div className="dark flex flex-1 flex-col bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-8">
        <PageHeader
          title="Circuit Lab"
          description="Build supported DC circuits and inspect simulated measurements."
        />
        <PlannedSection title="Circuit editor">
          The editor and DC solver are planned for upcoming phases. Results will be clearly labelled
          as simulated, and unsupported circuits will be reported rather than approximated.
        </PlannedSection>
      </div>
    </div>
  );
}
