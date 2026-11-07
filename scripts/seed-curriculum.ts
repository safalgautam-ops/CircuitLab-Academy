/**
 * Seeds curriculum content from content/curriculum.ts into PostgreSQL.
 *
 * Usage: bun run db:seed
 *
 * Idempotent: upserts by slug/key inside one transaction. It never deletes
 * lessons or assessments (learner progress and attempts reference them);
 * content removed from the source is reported for manual review instead.
 */
import { existsSync } from "node:fs";
import { and, eq, inArray, notInArray } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { curriculum } from "../content/curriculum";
import { CONTENT_SCHEMA_VERSION, curriculumSchema } from "../src/domain/learning/content-schema";
import { allLessons, findCurriculumProblems } from "../src/domain/learning/curriculum-validation";
import { parseDatabaseEnv } from "../src/lib/env-schema";
import * as schema from "../src/server/db/schema";

if (existsSync(".env") && typeof process.loadEnvFile === "function") process.loadEnvFile(".env");

async function main() {
  const parsed = curriculumSchema.safeParse(curriculum);
  if (!parsed.success) {
    console.error("Curriculum content failed schema validation:");
    for (const issue of parsed.error.issues) console.error(`  - ${issue.path.join(".")}: ${issue.message}`);
    process.exit(1);
  }
  const content = parsed.data;
  const problems = findCurriculumProblems(content);
  if (problems.length > 0) {
    console.error("Curriculum content has cross-reference problems:");
    for (const p of problems) console.error(`  - ${p}`);
    process.exit(1);
  }

  const { DATABASE_URL } = parseDatabaseEnv(process.env);
  const sql = postgres(DATABASE_URL, { max: 1 });
  const db = drizzle(sql, { schema });
  const counts = { paths: 0, courses: 0, modules: 0, lessons: 0, questions: 0, removedQuestions: 0 };

  try {
    await db.transaction(async (tx) => {
      const lessonIds = new Map<string, string>();

      for (const [pathIndex, path] of content.paths.entries()) {
        const [pathRow] = await tx
          .insert(schema.learningPaths)
          .values({ slug: path.slug, title: path.title, summary: path.summary, status: path.status, position: pathIndex, outline: path.outline ?? [] })
          .onConflictDoUpdate({
            target: schema.learningPaths.slug,
            set: { title: path.title, summary: path.summary, status: path.status, position: pathIndex, outline: path.outline ?? [] },
          })
          .returning({ id: schema.learningPaths.id });
        counts.paths++;

        for (const [courseIndex, course] of path.courses.entries()) {
          const [courseRow] = await tx
            .insert(schema.courses)
            .values({ pathId: pathRow!.id, slug: course.slug, title: course.title, summary: course.summary, position: courseIndex })
            .onConflictDoUpdate({
              target: [schema.courses.pathId, schema.courses.slug],
              set: { title: course.title, summary: course.summary, position: courseIndex },
            })
            .returning({ id: schema.courses.id });
          counts.courses++;

          for (const [moduleIndex, mod] of course.modules.entries()) {
            const [moduleRow] = await tx
              .insert(schema.modules)
              .values({ courseId: courseRow!.id, slug: mod.slug, title: mod.title, position: moduleIndex })
              .onConflictDoUpdate({
                target: [schema.modules.courseId, schema.modules.slug],
                set: { title: mod.title, position: moduleIndex },
              })
              .returning({ id: schema.modules.id });
            counts.modules++;

            for (const [lessonIndex, lesson] of mod.lessons.entries()) {
              const values = {
                moduleId: moduleRow!.id,
                title: lesson.title,
                summary: lesson.summary,
                position: lessonIndex,
                estimatedMinutes: lesson.estimatedMinutes,
                reviewStatus: lesson.reviewStatus,
                objectives: lesson.objectives,
                blocks: lesson.blocks,
                contentSchemaVersion: CONTENT_SCHEMA_VERSION,
              };
              const [lessonRow] = await tx
                .insert(schema.lessons)
                .values({ slug: lesson.slug, ...values })
                .onConflictDoUpdate({ target: schema.lessons.slug, set: values })
                .returning({ id: schema.lessons.id });
              lessonIds.set(lesson.slug, lessonRow!.id);
              counts.lessons++;
            }
          }
        }
      }

      // Second pass: relations that need every lesson id.
      for (const lesson of allLessons(content)) {
        const lessonId = lessonIds.get(lesson.slug)!;

        await tx.delete(schema.lessonPrerequisites).where(eq(schema.lessonPrerequisites.lessonId, lessonId));
        if (lesson.prerequisites.length > 0) {
          await tx.insert(schema.lessonPrerequisites).values(
            lesson.prerequisites.map((slug) => ({ lessonId, prerequisiteLessonId: lessonIds.get(slug)! })),
          );
        }

        await tx.delete(schema.lessonResources).where(eq(schema.lessonResources.lessonId, lessonId));
        if (lesson.resources.length > 0) {
          await tx.insert(schema.lessonResources).values(
            lesson.resources.map((r, position) => ({ lessonId, position, ...r })),
          );
        }

        if (!lesson.assessment) continue;
        const a = lesson.assessment;
        const [assessmentRow] = await tx
          .insert(schema.assessments)
          .values({ lessonId, title: a.title, passingPercent: a.passingPercent })
          .onConflictDoUpdate({
            target: schema.assessments.lessonId,
            set: { title: a.title, passingPercent: a.passingPercent },
          })
          .returning({ id: schema.assessments.id });
        const assessmentId = assessmentRow!.id;

        for (const [position, q] of a.questions.entries()) {
          await tx
            .insert(schema.questions)
            .values({ assessmentId, key: q.id, type: q.type, position, definition: q })
            .onConflictDoUpdate({
              target: [schema.questions.assessmentId, schema.questions.key],
              set: { type: q.type, position, definition: q },
            });
          counts.questions++;
        }
        // Attempts store answers by question key, so removed questions can be deleted safely.
        const removed = await tx
          .delete(schema.questions)
          .where(
            and(
              eq(schema.questions.assessmentId, assessmentId),
              notInArray(schema.questions.key, a.questions.map((q) => q.id)),
            ),
          )
          .returning({ id: schema.questions.id });
        counts.removedQuestions += removed.length;
      }

      const orphans = await tx
        .select({ slug: schema.lessons.slug })
        .from(schema.lessons)
        .where(notInArray(schema.lessons.slug, [...lessonIds.keys()]));
      if (orphans.length > 0) {
        console.warn(
          `Warning: lessons in the database but not in content (kept to preserve progress): ${orphans.map((o) => o.slug).join(", ")}`,
        );
      }
      const withoutAssessment = allLessons(content).filter((l) => !l.assessment).map((l) => lessonIds.get(l.slug)!);
      if (withoutAssessment.length > 0) {
        const stale = await tx
          .select({ id: schema.assessments.id })
          .from(schema.assessments)
          .where(inArray(schema.assessments.lessonId, withoutAssessment));
        if (stale.length > 0) console.warn(`Warning: ${stale.length} assessment(s) no longer in content were kept.`);
      }
    });

    console.log(
      `Seeded ${counts.paths} paths, ${counts.courses} courses, ${counts.modules} modules, ${counts.lessons} lessons, ${counts.questions} questions` +
        (counts.removedQuestions ? ` (removed ${counts.removedQuestions} obsolete questions)` : "") +
        ".",
    );
  } finally {
    await sql.end();
  }
}

main().catch((error: unknown) => {
  console.error("Seeding failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
