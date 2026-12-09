"use server";

import { asc, eq } from "drizzle-orm";
import { z } from "zod";
import { questionSchema } from "@/domain/learning/content-schema";
import { describeCorrectAnswer, gradeAssessment } from "@/domain/learning/grading";
import type { VerificationStatus } from "@/domain/learning/verification-status";
import { getVerifiedUser } from "@/server/auth/session";
import { getDb } from "@/server/db/client";
import { assessmentAttempts, assessments, lessons, questions } from "@/server/db/schema";
import { applyProgress } from "./progress-store";

const lessonOpenedInput = z.object({ lessonId: z.uuid() });

/** Records that a signed-in learner opened a lesson. Never implies mastery. */
export async function recordLessonOpened(input: unknown): Promise<{ status: VerificationStatus } | null> {
  const parsed = lessonOpenedInput.safeParse(input);
  if (!parsed.success) return null;
  const user = await getVerifiedUser();
  if (!user) return null;

  const db = getDb();
  const [lesson] = await db.select({ id: lessons.id }).from(lessons).where(eq(lessons.id, parsed.data.lessonId));
  if (!lesson) return null;

  const status = await db.transaction((tx) => applyProgress(tx, user.id, lesson.id, { type: "lesson_opened" }));
  return { status };
}

const answerSchema = z.union([
  z.string().max(64),
  z.array(z.string().max(64)).max(20),
  z.number().finite(),
]);

const submitInput = z.object({
  assessmentId: z.uuid(),
  answers: z.record(z.string().max(64), answerSchema).refine((a) => Object.keys(a).length <= 50, "too many answers"),
});

export type QuestionFeedback = {
  questionId: string;
  correct: boolean;
  answered: boolean;
  /** Shown after every graded attempt, so a learner can see why. */
  explanation: string;
  /** Only revealed once the checkpoint is passed, so a retry still tests understanding. */
  correctAnswer?: string;
};

export type SubmitAssessmentResult =
  | {
      ok: true;
      score: number;
      maxScore: number;
      percent: number;
      passingPercent: number;
      passed: boolean;
      status: VerificationStatus;
      feedback: QuestionFeedback[];
    }
  | { ok: false; reason: "unauthenticated" | "invalid-input" | "not-found" };

/** Grades a checkpoint server-side, stores the attempt and updates progress. */
export async function submitAssessment(input: unknown): Promise<SubmitAssessmentResult> {
  const parsed = submitInput.safeParse(input);
  if (!parsed.success) return { ok: false, reason: "invalid-input" };

  const user = await getVerifiedUser();
  if (!user) return { ok: false, reason: "unauthenticated" };

  const db = getDb();
  const [assessment] = await db.select().from(assessments).where(eq(assessments.id, parsed.data.assessmentId));
  if (!assessment) return { ok: false, reason: "not-found" };

  const questionRows = await db
    .select({ definition: questions.definition })
    .from(questions)
    .where(eq(questions.assessmentId, assessment.id))
    .orderBy(asc(questions.position));
  const definitions = questionRows.map((r) => questionSchema.parse(r.definition));

  const graded = gradeAssessment(definitions, parsed.data.answers, assessment.passingPercent);
  const knownIds = new Set(definitions.map((q) => q.id));
  const storedAnswers = Object.fromEntries(Object.entries(parsed.data.answers).filter(([id]) => knownIds.has(id)));

  const status = await db.transaction(async (tx) => {
    await tx.insert(assessmentAttempts).values({
      userId: user.id,
      assessmentId: assessment.id,
      answers: storedAnswers,
      results: graded.results,
      score: graded.score,
      maxScore: graded.maxScore,
      passed: graded.passed,
    });
    return applyProgress(tx, user.id, assessment.lessonId, { type: "assessment_graded", passed: graded.passed });
  });

  const feedback: QuestionFeedback[] = graded.results.map((result, i) => {
    const question = definitions[i]!;
    return graded.passed
      ? { ...result, explanation: question.explanation, correctAnswer: describeCorrectAnswer(question) }
      : { ...result, explanation: question.explanation };
  });

  return {
    ok: true,
    score: graded.score,
    maxScore: graded.maxScore,
    percent: graded.percent,
    passingPercent: assessment.passingPercent,
    passed: graded.passed,
    status,
    feedback,
  };
}
