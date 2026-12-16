import { describe, expect, it } from "vitest";
import type { Question } from "@/domain/learning/content-schema";
import {
  describeCorrectAnswer,
  gradeAssessment,
  gradeQuestion,
  withinTolerance,
} from "@/domain/learning/grading";
import { toPublicQuestion } from "@/domain/learning/public-question";

const single: Question = {
  id: "unit",
  type: "single-choice",
  prompt: "SI unit of current?",
  options: [
    { id: "volt", text: "Volt" },
    { id: "ampere", text: "Ampere" },
  ],
  correctOptionId: "ampere",
  explanation: "The ampere is the SI unit of electric current.",
};

const multiple: Question = {
  id: "power",
  type: "multiple-choice",
  prompt: "Which give power?",
  options: [
    { id: "vi", text: "P = VI" },
    { id: "i2r", text: "P = I²R" },
    { id: "v-over-r", text: "P = V/R" },
  ],
  correctOptionIds: ["vi", "i2r"],
  explanation: "V/R is current, not power.",
};

const numeric: Question = {
  id: "current",
  type: "numeric",
  prompt: "Current in mA?",
  unit: "mA",
  answer: 9,
  relativeTolerance: 0.01,
  explanation: "I = V / R = 9 V / 1 kΩ = 9 mA.",
};

describe("gradeQuestion", () => {
  it("grades single choice", () => {
    expect(gradeQuestion(single, "ampere").correct).toBe(true);
    expect(gradeQuestion(single, "volt").correct).toBe(false);
  });

  it("grades multiple choice all-or-nothing, order-independent", () => {
    expect(gradeQuestion(multiple, ["i2r", "vi"]).correct).toBe(true);
    expect(gradeQuestion(multiple, ["vi"]).correct).toBe(false);
    expect(gradeQuestion(multiple, ["vi", "i2r", "v-over-r"]).correct).toBe(false);
    expect(gradeQuestion(multiple, ["vi", "vi"]).correct).toBe(false);
  });

  it("grades numeric answers within the relative tolerance", () => {
    expect(gradeQuestion(numeric, 9).correct).toBe(true);
    expect(gradeQuestion(numeric, 9.09).correct).toBe(true);
    expect(gradeQuestion(numeric, 9.1).correct).toBe(false);
    expect(gradeQuestion(numeric, 0.009).correct).toBe(false); // wrong unit (A instead of mA)
  });

  it("treats missing and wrong-typed answers as incorrect without throwing", () => {
    expect(gradeQuestion(single, undefined)).toEqual({ questionId: "unit", answered: false, correct: false });
    expect(gradeQuestion(multiple, "vi").correct).toBe(false);
    expect(gradeQuestion(numeric, "9").correct).toBe(false);
    expect(gradeQuestion(numeric, Number.NaN).correct).toBe(false);
  });
});

describe("withinTolerance", () => {
  it("handles an expected value of zero", () => {
    expect(withinTolerance(0, 0, 0.01)).toBe(true);
    expect(withinTolerance(0.001, 0, 0.01)).toBe(false);
  });
});

describe("gradeAssessment", () => {
  const questions = [single, multiple, numeric];

  it("passes at the threshold", () => {
    const r = gradeAssessment(questions, { unit: "ampere", power: ["vi", "i2r"], current: 1 }, 66);
    expect(r).toMatchObject({ score: 2, maxScore: 3, percent: 67, passed: true });
  });

  it("fails below the threshold", () => {
    const r = gradeAssessment(questions, { unit: "ampere" }, 75);
    expect(r).toMatchObject({ score: 1, percent: 33, passed: false });
  });

  it("ignores answers to unknown questions", () => {
    const r = gradeAssessment([single], { unit: "ampere", injected: "x" }, 100);
    expect(r.results).toHaveLength(1);
    expect(r.passed).toBe(true);
  });
});

describe("toPublicQuestion", () => {
  it("strips answer keys, tolerances and explanations", () => {
    for (const q of [single, multiple, numeric]) {
      const json = JSON.stringify(toPublicQuestion(q));
      expect(json).not.toMatch(/correct|explanation|answer|tolerance/i);
    }
  });
});

describe("describeCorrectAnswer", () => {
  it("formats each question type", () => {
    expect(describeCorrectAnswer(single)).toBe("Ampere");
    expect(describeCorrectAnswer(multiple)).toBe("P = VI; P = I²R");
    expect(describeCorrectAnswer(numeric)).toBe("9 mA");
  });
});
