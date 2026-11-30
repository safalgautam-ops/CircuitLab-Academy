/**
 * Counts the vocabulary terms in the curriculum so the numbers in the
 * vocabulary volumes index can be regenerated instead of counted by hand.
 *
 * A term is one entry in a lesson's `key-terms` block, which is what the
 * volumes give a section to. The per-path totals are the index's "Terms"
 * column and the lesson counts are its "Lessons" column.
 *
 * Usage:
 *   bun run content:count-terms            the index table
 *   bun run content:count-terms --lessons  add the per-lesson breakdown
 *
 * Lessons come from `content/curriculum.ts`, so a lesson outside a path is not
 * counted. A volume that gains a section for a term missing from `key-terms`
 * will disagree with these numbers.
 */
import type { LessonContent } from "../src/domain/learning/content-schema";
import { curriculum } from "../content/curriculum";

const showLessons = process.argv.includes("--lessons");

const termCount = (lesson: LessonContent): number =>
  lesson.blocks.reduce((total, block) => (block.type === "key-terms" ? total + block.terms.length : total), 0);

const paths = curriculum.paths
  .map((path) => {
    const lessons = path.courses
      .flatMap((course) => course.modules.flatMap((module) => module.lessons))
      .map((lesson) => ({ slug: lesson.slug, terms: termCount(lesson) }));
    return { title: path.title, lessons, terms: lessons.reduce((total, lesson) => total + lesson.terms, 0) };
  })
  .filter((path) => path.lessons.length > 0);

const lessonTotal = paths.reduce((total, path) => total + path.lessons.length, 0);
const termTotal = paths.reduce((total, path) => total + path.terms, 0);

console.log("| Course | Lessons | Terms |");
console.log("| --- | --- | --- |");
for (const path of paths) console.log(`| ${path.title} | ${path.lessons.length} | ${path.terms} |`);
console.log(`\n**Total: ${lessonTotal} lesson sections, ${termTotal.toLocaleString("en-US")} terms.**`);

if (showLessons) {
  for (const path of paths) {
    console.log(`\n${path.title} (${path.lessons.length} lessons, ${path.terms} terms)`);
    path.lessons.forEach((lesson, index) => {
      console.log(`  ${String(index + 1).padStart(2)}. ${String(lesson.terms).padStart(3)}  ${lesson.slug}`);
    });
  }
}
