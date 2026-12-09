import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import type { LessonBlock, PlannedCourse } from "../../../domain/learning/content-schema";
import { verificationStatuses } from "../../../domain/learning/verification-status";
import { user } from "./auth";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
};

export const pathStatus = pgEnum("path_status", ["available", "planned"]);
export const reviewStatus = pgEnum("content_review_status", ["draft", "reviewed"]);
export const resourceKind = pgEnum("resource_kind", ["standard", "reference", "datasheet", "textbook", "video"]);
export const questionType = pgEnum("question_type", ["single-choice", "multiple-choice", "numeric"]);
export const verificationStatus = pgEnum("verification_status", verificationStatuses);

export const learningPaths = pgTable("learning_paths", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  status: pathStatus("status").notNull(),
  position: integer("position").notNull(),
  /** Planned courses and their topics, shown before lessons exist. */
  outline: jsonb("outline").$type<PlannedCourse[]>().notNull().default([]),
  ...timestamps,
});

export const courses = pgTable(
  "courses",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    pathId: uuid("path_id")
      .notNull()
      .references(() => learningPaths.id, { onDelete: "cascade" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    summary: text("summary").notNull(),
    position: integer("position").notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex("courses_path_slug_uq").on(t.pathId, t.slug)],
);

export const modules = pgTable(
  "modules",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    courseId: uuid("course_id")
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    position: integer("position").notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex("modules_course_slug_uq").on(t.courseId, t.slug)],
);

export const lessons = pgTable(
  "lessons",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    moduleId: uuid("module_id")
      .notNull()
      .references(() => modules.id, { onDelete: "restrict" }),
    /** Globally unique so lesson URLs and prerequisites stay stable. */
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    summary: text("summary").notNull(),
    position: integer("position").notNull(),
    estimatedMinutes: integer("estimated_minutes").notNull(),
    reviewStatus: reviewStatus("review_status").notNull(),
    objectives: jsonb("objectives").$type<string[]>().notNull(),
    /** Structured lesson blocks; re-validated with Zod when read. */
    blocks: jsonb("blocks").$type<LessonBlock[]>().notNull(),
    contentSchemaVersion: integer("content_schema_version").notNull(),
    ...timestamps,
  },
  (t) => [index("lessons_module_idx").on(t.moduleId)],
);

export const lessonPrerequisites = pgTable(
  "lesson_prerequisites",
  {
    lessonId: uuid("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
    prerequisiteLessonId: uuid("prerequisite_lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
  },
  (t) => [
    primaryKey({ columns: [t.lessonId, t.prerequisiteLessonId] }),
    index("lesson_prerequisites_prereq_idx").on(t.prerequisiteLessonId),
  ],
);

export const lessonResources = pgTable(
  "lesson_resources",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    lessonId: uuid("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    publisher: text("publisher").notNull(),
    url: text("url").notNull(),
    kind: resourceKind("kind").notNull(),
    position: integer("position").notNull(),
  },
  (t) => [index("lesson_resources_lesson_idx").on(t.lessonId)],
);

export const assessments = pgTable("assessments", {
  id: uuid("id").primaryKey().defaultRandom(),
  lessonId: uuid("lesson_id")
    .notNull()
    .unique()
    .references(() => lessons.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  passingPercent: integer("passing_percent").notNull(),
  ...timestamps,
});

/**
 * Questions. `definition` holds the full validated question including the
 * answer key and explanation; it must only be read by server-side grading and
 * projected through `toPublicQuestion` before reaching a client.
 */
export const questions = pgTable(
  "questions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    assessmentId: uuid("assessment_id")
      .notNull()
      .references(() => assessments.id, { onDelete: "cascade" }),
    key: text("key").notNull(),
    type: questionType("type").notNull(),
    position: integer("position").notNull(),
    definition: jsonb("definition").notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex("questions_assessment_key_uq").on(t.assessmentId, t.key)],
);

export type StoredAnswer = string | string[] | number;
export type StoredResult = { questionId: string; correct: boolean; answered: boolean };

export const assessmentAttempts = pgTable(
  "assessment_attempts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    assessmentId: uuid("assessment_id")
      .notNull()
      .references(() => assessments.id, { onDelete: "cascade" }),
    answers: jsonb("answers").$type<Record<string, StoredAnswer>>().notNull(),
    results: jsonb("results").$type<StoredResult[]>().notNull(),
    score: integer("score").notNull(),
    maxScore: integer("max_score").notNull(),
    passed: boolean("passed").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("assessment_attempts_user_assessment_idx").on(t.userId, t.assessmentId)],
);

export const lessonProgress = pgTable(
  "lesson_progress",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    lessonId: uuid("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
    status: verificationStatus("status").notNull(),
    firstOpenedAt: timestamp("first_opened_at", { withTimezone: true }),
    theoryVerifiedAt: timestamp("theory_verified_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [
    primaryKey({ columns: [t.userId, t.lessonId] }),
    index("lesson_progress_lesson_idx").on(t.lessonId),
  ],
);
