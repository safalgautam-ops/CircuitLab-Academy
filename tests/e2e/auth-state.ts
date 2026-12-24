import type { TestInfo } from "@playwright/test";

/** Saved session for the learner created by auth.setup.ts, one file per device project. */
export function authStatePath(projectName: string): string {
  const device = projectName.includes("mobile") ? "mobile" : "desktop";
  return `playwright/.auth/${device}.json`;
}

export const signedIn = ({ project }: TestInfo) => ({ storageState: authStatePath(project.name) });
