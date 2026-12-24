import { expect, test as setup } from "@playwright/test";
import { authStatePath } from "./auth-state";

setup("create a signed-in learner", async ({ page }) => {
  const email = `e2e-shared-${setup.info().project.name}-${Date.now()}@example.test`;
  await page.goto("/sign-up");
  await page.getByLabel("Name").fill("E2E Reader");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("e2e-password-1234");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await page.context().storageState({ path: authStatePath(setup.info().project.name) });
});
