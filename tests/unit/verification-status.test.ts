import { describe, expect, it } from "vitest";
import { applyProgressEvent, hasTheoryVerification } from "@/domain/learning/verification-status";

describe("applyProgressEvent", () => {
  it("opening a lesson moves not_started to learning, never further", () => {
    expect(applyProgressEvent("not_started", { type: "lesson_opened" })).toBe("learning");
    expect(applyProgressEvent("learning", { type: "lesson_opened" })).toBe("learning");
  });

  it("passing the checkpoint verifies theory", () => {
    expect(applyProgressEvent("learning", { type: "assessment_graded", passed: true })).toBe(
      "theory_verified",
    );
    expect(applyProgressEvent("not_started", { type: "assessment_graded", passed: true })).toBe(
      "theory_verified",
    );
  });

  it("failing the checkpoint leaves the learner in learning", () => {
    expect(applyProgressEvent("not_started", { type: "assessment_graded", passed: false })).toBe(
      "learning",
    );
  });

  it("never downgrades earlier evidence", () => {
    expect(applyProgressEvent("theory_verified", { type: "assessment_graded", passed: false })).toBe(
      "theory_verified",
    );
    expect(applyProgressEvent("theory_verified", { type: "lesson_opened" })).toBe("theory_verified");
    expect(applyProgressEvent("simulation_verified", { type: "assessment_graded", passed: true })).toBe(
      "simulation_verified",
    );
  });
});

describe("hasTheoryVerification", () => {
  it("is true for theory_verified and every later state", () => {
    expect(hasTheoryVerification("not_started")).toBe(false);
    expect(hasTheoryVerification("learning")).toBe(false);
    expect(hasTheoryVerification("theory_verified")).toBe(true);
    expect(hasTheoryVerification("simulation_verified")).toBe(true);
    expect(hasTheoryVerification("physical_verification_pending")).toBe(true);
    expect(hasTheoryVerification("physically_verified")).toBe(true);
  });
});
