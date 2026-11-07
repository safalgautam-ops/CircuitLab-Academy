import type { Metadata } from "next";
import { PageHeader, PlannedSection } from "@/components/page-placeholder";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-8">
      <PageHeader title="Dashboard" description="Your learning progress, checkpoints and next steps." />
      <PlannedSection title="Progress overview">
        Progress tracking arrives with lessons and accounts. Opening a lesson will not count as
        mastery; progress is based on verified checkpoints.
      </PlannedSection>
    </div>
  );
}
