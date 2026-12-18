import type { CurriculumContent, LessonContent } from "./content-schema";

export function allLessons(curriculum: CurriculumContent): LessonContent[] {
  return curriculum.paths.flatMap((p) =>
    p.courses.flatMap((c) => c.modules.flatMap((m) => m.lessons)),
  );
}

/**
 * Cross-reference checks that a per-field schema cannot express: unique slugs,
 * prerequisites that exist, no self-references and no prerequisite cycles.
 * Returns a list of problems (empty when valid).
 */
export function findCurriculumProblems(curriculum: CurriculumContent): string[] {
  const problems: string[] = [];

  const pathSlugs = curriculum.paths.map((p) => p.slug);
  for (const dup of duplicates(pathSlugs)) problems.push(`duplicate path slug "${dup}"`);

  for (const path of curriculum.paths) {
    if (path.status === "available" && path.courses.length === 0) {
      problems.push(`path "${path.slug}" is available but has no courses`);
    }
    for (const dup of duplicates(path.courses.map((c) => c.slug))) {
      problems.push(`duplicate course slug "${dup}" in path "${path.slug}"`);
    }
    for (const course of path.courses) {
      for (const dup of duplicates(course.modules.map((m) => m.slug))) {
        problems.push(`duplicate module slug "${dup}" in course "${course.slug}"`);
      }
    }
  }

  const lessons = allLessons(curriculum);
  for (const dup of duplicates(lessons.map((l) => l.slug))) {
    problems.push(`duplicate lesson slug "${dup}"`);
  }

  const bySlug = new Map(lessons.map((l) => [l.slug, l]));
  for (const lesson of lessons) {
    for (const prereq of lesson.prerequisites) {
      if (prereq === lesson.slug) problems.push(`lesson "${lesson.slug}" lists itself as a prerequisite`);
      else if (!bySlug.has(prereq)) problems.push(`lesson "${lesson.slug}" has unknown prerequisite "${prereq}"`);
    }
  }

  // Depth-first search for prerequisite cycles.
  const state = new Map<string, "visiting" | "done">();
  const visit = (slug: string, trail: string[]): void => {
    if (state.get(slug) === "done") return;
    if (state.get(slug) === "visiting") {
      problems.push(`prerequisite cycle: ${[...trail.slice(trail.indexOf(slug)), slug].join(" → ")}`);
      return;
    }
    state.set(slug, "visiting");
    for (const next of bySlug.get(slug)?.prerequisites ?? []) {
      if (next !== slug && bySlug.has(next)) visit(next, [...trail, slug]);
    }
    state.set(slug, "done");
  };
  for (const lesson of lessons) visit(lesson.slug, []);

  return problems;
}

function duplicates(values: string[]): string[] {
  const seen = new Set<string>();
  const dups = new Set<string>();
  for (const v of values) (seen.has(v) ? dups : seen).add(v);
  return [...dups];
}
