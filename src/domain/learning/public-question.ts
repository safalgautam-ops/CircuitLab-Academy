import type { Question } from "./content-schema";

/**
 * Client-safe projection of a question: no correct answers, tolerances or
 * explanations. Only this shape may be sent to the browser before grading.
 */
export type PublicQuestion =
  | { id: string; type: "single-choice" | "multiple-choice"; prompt: string; options: { id: string; text: string }[] }
  | { id: string; type: "numeric"; prompt: string; unit: string };

export function toPublicQuestion(question: Question): PublicQuestion {
  if (question.type === "numeric") {
    return { id: question.id, type: "numeric", prompt: question.prompt, unit: question.unit };
  }
  return {
    id: question.id,
    type: question.type,
    prompt: question.prompt,
    options: question.options.map(({ id, text }) => ({ id, text })),
  };
}
