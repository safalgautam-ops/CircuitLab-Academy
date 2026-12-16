/**
 * Learner verification states. Ordered from least to most
 * evidence. Opening a lesson is never treated as mastery.
 */
export const verificationStatuses = [
  "not_started",
  "learning",
  "theory_verified",
  "simulation_verified",
  "physical_verification_pending",
  "physically_verified",
] as const;

export type VerificationStatus = (typeof verificationStatuses)[number];

export const verificationStatusLabels: Record<VerificationStatus, string> = {
  not_started: "Not started",
  learning: "Learning",
  theory_verified: "Theory verified",
  simulation_verified: "Simulation verified",
  physical_verification_pending: "Physical verification pending",
  physically_verified: "Physically verified",
};

export type ProgressEvent =
  | { type: "lesson_opened" }
  | { type: "assessment_graded"; passed: boolean };

const rank = (status: VerificationStatus) => verificationStatuses.indexOf(status);

/**
 * Applies a learning event. Status only moves forward: a failed retry never
 * removes earlier verified evidence, and opening a lesson never implies mastery.
 */
export function applyProgressEvent(
  current: VerificationStatus,
  event: ProgressEvent,
): VerificationStatus {
  const target: VerificationStatus =
    event.type === "lesson_opened"
      ? "learning"
      : event.passed
        ? "theory_verified"
        : "learning";
  return rank(target) > rank(current) ? target : current;
}

/** True once theory has been verified (or any later, stronger evidence exists). */
export function hasTheoryVerification(status: VerificationStatus): boolean {
  return rank(status) >= rank("theory_verified");
}
