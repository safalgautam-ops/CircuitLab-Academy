/**
 * Counts the vocabulary terms in the curriculum so the numbers in the
 * vocabulary volumes index can be regenerated instead of counted by hand.
 *
 * A term is one entry in a lesson's `key-terms` block, which is exactly what
 * the volumes give a section to. The per-path total is the "Terms" column of
 * the index table, and the lesson count beside it is the number of lesson
 * sections in the matching volume.
 *
 * Usage:
 *   bun run content:count-terms             the index table
 *   bun run content:count-terms --lessons   add the per-lesson breakdown
 *   bun run content:count-terms --json      machine-readable totals
 *
 * Lessons are read from `content/curriculum.ts`, so a lesson that is not in a
 * path is not counted. If a volume gains a section for a term that is not in a
 * `key-terms` block, these counts and the volume will disagree.
 */
import type { LessonContent } from "../src/domain/learning/content-schema";
import { curriculum } from "../content/curriculum";

const args = new Set(process.argv.slice(2));

const termCount = (lesson: LessonContent): number =>
  lesson.blocks.reduce((total, block) => (block.type === "key-terms" ? total + block.terms.length : total), 0);

const paths = curriculum.paths
  .map((path) => {
    const lessons = path.courses
      .flatMap((course) => course.modules.flatMap((module) => module.lessons))
      .map((lesson) => ({ slug: lesson.slug, title: lesson.title, terms: termCount(lesson) }));
    return {
      slug: path.slug,
      title: path.title,
      lessons,
      terms: lessons.reduce((total, lesson) => total + lesson.terms, 0),
    };
  })
  .filter((path) => path.lessons.length > 0);

const totals = {
  paths: paths.length,
  lessons: paths.reduce((total, path) => total + path.lessons.length, 0),
  terms: paths.reduce((total, path) => total + path.terms, 0),
};

if (args.has("--json")) {
  console.log(JSON.stringify({ totals, paths }, null, 2));
  process.exit(0);
}

console.log("| Course | Lessons | Terms |");
console.log("| --- | --- | --- |");
for (const path of paths) {
  console.log(`| ${path.title} | ${path.lessons.length} | ${path.terms} |`);
}
console.log(`\n**Total: ${totals.lessons} lesson sections, ${totals.terms.toLocaleString("en-US")} terms.**`);

if (args.has("--lessons")) {
  for (const path of paths) {
    console.log(`\n${path.title} (${path.lessons.length} lessons, ${path.terms} terms)`);
    path.lessons.forEach((lesson, index) => {
      console.log(`  ${String(index + 1).padStart(2, " ")}. ${lesson.terms.toString().padStart(3, " ")}  ${lesson.slug}`);
    });
  }
}
