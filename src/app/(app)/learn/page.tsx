import type { Metadata } from "next";
import { PageHeader, PlannedSection } from "@/components/page-placeholder";

export const metadata: Metadata = { title: "Learn" };

export default function LearnPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-8">
      <PageHeader title="Learn" description="Learning paths, courses, modules and lessons." />
      <PlannedSection title="Learning paths">
        The curriculum, lesson viewer and quizzes are planned for upcoming phases.
      </PlannedSection>
    </div>
  );
}
