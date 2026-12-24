import type { PlannedCourse } from "@/domain/learning/content-schema";

/** Courses and topics announced for a planned path. */
export function PlannedOutline({ courses, compact = false }: { courses: PlannedCourse[]; compact?: boolean }) {
  return (
    <ol className={compact ? "flex flex-col gap-3" : "grid gap-4 sm:grid-cols-2"}>
      {courses.map((course, index) => (
        <li key={course.title} className={compact ? "" : "surface-card p-5"}>
          <p className={compact ? "text-sm font-medium" : "font-semibold"}>
            <span className="mr-2 font-mono text-xs text-muted-foreground">{index + 1}</span>
            {course.title}
          </p>
          <ul className={compact ? "mt-1 flex flex-col gap-0.5 pl-5 text-xs text-muted-foreground" : "mt-2 flex list-disc flex-col gap-1 pl-5 text-sm text-muted-foreground"}>
            {course.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
