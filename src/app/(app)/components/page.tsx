import type { Metadata } from "next";
import { PageHeader, PlannedSection } from "@/components/page-placeholder";

export const metadata: Metadata = { title: "Components" };

export default function ComponentsPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-8">
      <PageHeader
        title="Components"
        description="Electronic components with datasheet-referenced specifications."
      />
      <PlannedSection title="Component catalog">
        The catalog, detail pages and 3D inspection are planned for upcoming phases.
        Specifications will cite manufacturer datasheets.
      </PlannedSection>
    </div>
  );
}
