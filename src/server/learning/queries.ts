import "server-only";
import { cache } from "react";
import { and, asc, eq, inArray } from "drizzle-orm";
import { lessonBlocksSchema, questionSchema, type LessonBlock, type PlannedCourse } from "@/domain/learning/content-schema";
import { toPublicQuestion, type PublicQuestion } from "@/domain/learning/public-question";
import type { VerificationStatus } from "@/domain/learning/verification-status";
import { getDb } from "@/server/db/client";
import {
  assessments,
  courses,
  learningPaths,
  lessonPrerequisites,
  lessonProgress,
  lessonResources,
  lessons,
  modules,
  questions,
} from "@/server/db/schema";

export type PathSummary = {
  slug: string;
  title: string;
  summary: string;
  status: "available" | "planned";
  outline: PlannedCourse[];
  lessonCount: number;
  lessonIds: string[];
  totalMinutes: number;
};

export async function listPaths(): Promise<PathSummary[]> {
  const db = getDb();
  const paths = await db.select().from(learningPaths).orderBy(asc(learningPaths.position));
  const lessonRows = await db
    .select({ pathId: courses.pathId, lessonId: lessons.id, minutes: lessons.estimatedMinutes })
    .from(lessons)
    .innerJoin(modules, eq(lessons.moduleId, modules.id))
    .innerJoin(courses, eq(modules.courseId, courses.id));
  return paths.map((p) => {
    const rows = lessonRows.filter((l) => l.pathId === p.id);
    return {
      slug: p.slug,
      title: p.title,
      summary: p.summary,
      status: p.status,
      outline: p.outline,
      lessonCount: rows.length,
      lessonIds: rows.map((r) => r.lessonId),
      totalMinutes: rows.reduce((sum, r) => sum + r.minutes, 0),
    };
  });
}

export type LessonListItem = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  reviewStatus: "draft" | "reviewed";
};

export type PathOutline = {
  slug: string;
  title: string;
  summary: string;
  status: "available" | "planned";
  plannedCourses: PlannedCourse[];
  courses: {
    slug: string;
    title: string;
    summary: string;
    modules: { slug: string; title: string; lessons: LessonListItem[] }[];
  }[];
};

/** Full ordered outline of one path, or null if the path does not exist. */
export const getPathOutline = cache(async function getPathOutline(pathSlug: string): Promise<PathOutline | null> {
  const db = getDb();
  const [path] = await db.select().from(learningPaths).where(eq(learningPaths.slug, pathSlug));
  if (!path) return null;

  const rows = await db
    .select({ course: courses, module: modules, lesson: lessons })
    .from(courses)
    .innerJoin(modules, eq(modules.courseId, courses.id))
    .innerJoin(lessons, eq(lessons.moduleId, modules.id))
    .where(eq(courses.pathId, path.id))
    .orderBy(asc(courses.position), asc(modules.position), asc(lessons.position));

  const outline: PathOutline = { slug: path.slug, title: path.title, summary: path.summary, status: path.status, plannedCourses: path.outline, courses: [] };
  for (const { course, module, lesson } of rows) {
    let c = outline.courses.find((x) => x.slug === course.slug);
    if (!c) {
      c = { slug: course.slug, title: course.title, summary: course.summary, modules: [] };
      outline.courses.push(c);
    }
    let m = c.modules.find((x) => x.slug === module.slug);
    if (!m) {
      m = { slug: module.slug, title: module.title, lessons: [] };
      c.modules.push(m);
    }
    m.lessons.push({
      id: lesson.id,
      slug: lesson.slug,
      title: lesson.title,
      summary: lesson.summary,
      estimatedMinutes: lesson.estimatedMinutes,
      reviewStatus: lesson.reviewStatus,
    });
  }
  return outline;
});

export function flattenLessons(outline: PathOutline): LessonListItem[] {
  return outline.courses.flatMap((c) => c.modules.flatMap((m) => m.lessons));
}

export type LessonPage = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  reviewStatus: "draft" | "reviewed";
  objectives: string[];
  blocks: LessonBlock[];
  path: { slug: string; title: string };
  course: { title: string };
  module: { title: string };
  prerequisites: { id: string; slug: string; title: string }[];
  resources: { title: string; publisher: string; url: string; kind: "standard" | "reference" | "datasheet" | "textbook" | "video" }[];
  assessment: { id: string; title: string; passingPercent: number; questions: PublicQuestion[] } | null;
  previous: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
};

export class ContentIntegrityError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ContentIntegrityError";
  }
}

/**
 * Loads a lesson for display. Returns null when the lesson does not exist in
 * the given path. Stored JSON is re-validated; invalid content raises an error
 * rather than rendering partial or guessed content. Answer keys are stripped.
 */
export const getLessonPage = cache(async function getLessonPage(pathSlug: string, lessonSlug: string): Promise<LessonPage | null> {
  const db = getDb();
  const [row] = await db
    .select({ lesson: lessons, module: modules, course: courses, path: learningPaths })
    .from(lessons)
    .innerJoin(modules, eq(lessons.moduleId, modules.id))
    .innerJoin(courses, eq(modules.courseId, courses.id))
    .innerJoin(learningPaths, eq(courses.pathId, learningPaths.id))
    .where(and(eq(lessons.slug, lessonSlug), eq(learningPaths.slug, pathSlug)));
  if (!row) return null;

  const blocks = lessonBlocksSchema.safeParse(row.lesson.blocks);
  if (!blocks.success) throw new ContentIntegrityError(`Lesson "${lessonSlug}" has invalid stored content.`);

  const [prerequisites, resources, assessmentRows, outline] = await Promise.all([
    db
      .select({ id: lessons.id, slug: lessons.slug, title: lessons.title })
      .from(lessonPrerequisites)
      .innerJoin(lessons, eq(lessonPrerequisites.prerequisiteLessonId, lessons.id))
      .where(eq(lessonPrerequisites.lessonId, row.lesson.id))
      .orderBy(asc(lessons.title)),
    db
      .select({ title: lessonResources.title, publisher: lessonResources.publisher, url: lessonResources.url, kind: lessonResources.kind })
      .from(lessonResources)
      .where(eq(lessonResources.lessonId, row.lesson.id))
      .orderBy(asc(lessonResources.position)),
    db.select().from(assessments).where(eq(assessments.lessonId, row.lesson.id)),
    getPathOutline(pathSlug),
  ]);

  let assessment: LessonPage["assessment"] = null;
  const assessmentRow = assessmentRows[0];
  if (assessmentRow) {
    const questionRows = await db
      .select({ definition: questions.definition })
      .from(questions)
      .where(eq(questions.assessmentId, assessmentRow.id))
      .orderBy(asc(questions.position));
    assessment = {
      id: assessmentRow.id,
      title: assessmentRow.title,
      passingPercent: assessmentRow.passingPercent,
      questions: questionRows.map(({ definition }) => {
        const parsed = questionSchema.safeParse(definition);
        if (!parsed.success) throw new ContentIntegrityError(`Lesson "${lessonSlug}" has an invalid stored question.`);
        return toPublicQuestion(parsed.data);
      }),
    };
  }

  const ordered = outline ? flattenLessons(outline) : [];
  const index = ordered.findIndex((l) => l.id === row.lesson.id);
  const neighbour = (i: number) => {
    const l = ordered[i];
    return l ? { slug: l.slug, title: l.title } : null;
  };

  return {
    id: row.lesson.id,
    slug: row.lesson.slug,
    title: row.lesson.title,
    summary: row.lesson.summary,
    estimatedMinutes: row.lesson.estimatedMinutes,
    reviewStatus: row.lesson.reviewStatus,
    objectives: row.lesson.objectives,
    blocks: blocks.data,
    path: { slug: row.path.slug, title: row.path.title },
    course: { title: row.course.title },
    module: { title: row.module.title },
    prerequisites,
    resources,
    assessment,
    previous: index > 0 ? neighbour(index - 1) : null,
    next: index >= 0 ? neighbour(index + 1) : null,
  };
});

/** Progress for one learner, keyed by lesson id. Missing entries mean "not_started". */
export async function getProgressMap(
  userId: string,
  lessonIds?: readonly string[],
): Promise<Map<string, VerificationStatus>> {
  if (lessonIds && lessonIds.length === 0) return new Map();
  const db = getDb();
  const rows = await db
    .select({ lessonId: lessonProgress.lessonId, status: lessonProgress.status })
    .from(lessonProgress)
    .where(
      lessonIds
        ? and(eq(lessonProgress.userId, userId), inArray(lessonProgress.lessonId, [...lessonIds]))
        : eq(lessonProgress.userId, userId),
    );
  return new Map(rows.map((r) => [r.lessonId, r.status]));
}

export type DashboardLesson = LessonListItem & {
  pathSlug: string;
  pathTitle: string;
  status: VerificationStatus;
  updatedAt: Date | null;
};

/** Every lesson in available paths with the learner's status, in curriculum order. */
export async function getDashboardLessons(userId: string): Promise<DashboardLesson[]> {
  const db = getDb();
  const rows = await db
    .select({ lesson: lessons, path: learningPaths, progress: lessonProgress })
    .from(lessons)
    .innerJoin(modules, eq(lessons.moduleId, modules.id))
    .innerJoin(courses, eq(modules.courseId, courses.id))
    .innerJoin(learningPaths, eq(courses.pathId, learningPaths.id))
    .leftJoin(lessonProgress, and(eq(lessonProgress.lessonId, lessons.id), eq(lessonProgress.userId, userId)))
    .where(eq(learningPaths.status, "available"))
    .orderBy(asc(learningPaths.position), asc(courses.position), asc(modules.position), asc(lessons.position));

  return rows.map(({ lesson, path, progress }) => ({
    id: lesson.id,
    slug: lesson.slug,
    title: lesson.title,
    summary: lesson.summary,
    estimatedMinutes: lesson.estimatedMinutes,
    reviewStatus: lesson.reviewStatus,
    pathSlug: path.slug,
    pathTitle: path.title,
    status: progress?.status ?? "not_started",
    updatedAt: progress?.updatedAt ?? null,
  }));
}
