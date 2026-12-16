import type { Question } from "./content-schema";

export type LearnerAnswer = string | string[] | number;

export type QuestionResult = {
  questionId: string;
  correct: boolean;
  answered: boolean;
};

export type AssessmentResult = {
  results: QuestionResult[];
  score: number;
  maxScore: number;
  percent: number;
  passed: boolean;
};

/** Grades one question. Wrong-typed or missing answers are incorrect, never errors. */
export function gradeQuestion(question: Question, answer: LearnerAnswer | undefined): QuestionResult {
  const base = { questionId: question.id };
  if (answer === undefined) return { ...base, answered: false, correct: false };

  switch (question.type) {
    case "single-choice":
      return { ...base, answered: true, correct: answer === question.correctOptionId };

    case "multiple-choice": {
      if (!Array.isArray(answer)) return { ...base, answered: true, correct: false };
      const chosen = new Set(answer);
      const expected = new Set(question.correctOptionIds);
      const correct =
        chosen.size === expected.size && [...expected].every((id) => chosen.has(id));
      return { ...base, answered: answer.length > 0, correct };
    }

    case "numeric": {
      if (typeof answer !== "number" || !Number.isFinite(answer)) {
        return { ...base, answered: typeof answer === "number", correct: false };
      }
      return { ...base, answered: true, correct: withinTolerance(answer, question.answer, question.relativeTolerance) };
    }
  }
}

/**
 * Relative tolerance against the expected value, with a tiny absolute floor so
 * an expected value of exactly zero can still be matched.
 */
export function withinTolerance(actual: number, expected: number, relativeTolerance: number): boolean {
  const allowed = Math.max(Math.abs(expected) * relativeTolerance, 1e-12);
  return Math.abs(actual - expected) <= allowed;
}

/** All-or-nothing scoring per question; passing compares the percentage. */
export function gradeAssessment(
  questions: readonly Question[],
  answers: Readonly<Record<string, LearnerAnswer | undefined>>,
  passingPercent: number,
): AssessmentResult {
  const results = questions.map((q) => gradeQuestion(q, answers[q.id]));
  const score = results.filter((r) => r.correct).length;
  const maxScore = questions.length;
  const percent = maxScore === 0 ? 0 : Math.round((score / maxScore) * 100);
  return { results, score, maxScore, percent, passed: maxScore > 0 && percent >= passingPercent };
}

/** Human-readable correct answer, for feedback after submission. */
export function describeCorrectAnswer(question: Question): string {
  switch (question.type) {
    case "single-choice":
      return question.options.find((o) => o.id === question.correctOptionId)?.text ?? "";
    case "multiple-choice":
      return question.options
        .filter((o) => question.correctOptionIds.includes(o.id))
        .map((o) => o.text)
        .join("; ");
    case "numeric":
      return `${question.answer} ${question.unit}`;
  }
}
