import { expect, test, type Page } from "@playwright/test";
import { authStatePath } from "./auth-state";

/**
 * Requires a migrated and seeded database: `bun run db:setup`.
 */
const lesson1 = "/learn/electronics-foundations/voltage-current-resistance";

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1280) < 768;

test.beforeAll(async ({ request }) => {
  const health = await request.get("/api/health");
  expect(health.status(), "Database unavailable — run `bun run db:setup` before e2e tests").toBe(200);
});

test.describe("signed-in reader", () => {
  test.use({ storageState: async ({}, apply, testInfo) => apply(authStatePath(testInfo.project.name)) });

  test("browses paths and reads a lesson", async ({ page }) => {
    await page.goto("/learn");
    await expect(page.getByRole("heading", { name: "Electronics Foundations" })).toBeVisible();
    // Every path is available and linked; none is left as a planned placeholder.
    await expect(page.getByRole("heading", { name: "Available now" })).toBeVisible();
    await expect(page.getByText("Planned", { exact: true })).toHaveCount(0);
    const pathCards = page.getByRole("listitem").filter({ has: page.getByRole("heading", { level: 3 }) });
    await expect(pathCards).toHaveCount(7);

    const security = page.getByRole("listitem").filter({ hasText: "Hardware Cybersecurity" });
    await security.getByRole("link", { name: "Hardware Cybersecurity", exact: true }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Hardware Cybersecurity" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Threat Modelling Hardware" })).toBeVisible();

    await page.goto("/learn");
    await page.getByRole("link", { name: "Electronics Foundations", exact: true }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Electronics Foundations" })).toBeVisible();
    await page.getByRole("link", { name: "Ohm's law" }).click();

    await expect(page.getByRole("heading", { level: 1, name: "Ohm's law" })).toBeVisible();
    await expect(page).toHaveTitle(/Ohm's law/);
    await expect(page.getByText("Draft content", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Learning objectives" })).toBeVisible();
    await expect(page.getByRole("img", { name: /battery connected across a single resistor/i })).toBeVisible();

    // Interactive calculator: defaults are 9 V and 1 kΩ → 9 mA, 81 mW.
    const calculator = page.getByRole("region", { name: "Ohm's law calculator" });
    await expect(calculator.getByText("9 mA")).toBeVisible();
    await expect(calculator.getByText("81 mW")).toBeVisible();
    await calculator.getByRole("textbox", { name: "Resistance (R) value" }).fill("0");
    await expect(calculator.getByRole("alert")).toContainText("greater than zero");

    await expect(page.getByRole("button", { name: "Submit answers" })).toBeEnabled();
  });

  test("unknown lessons show a not-found message", async ({ page }) => {
    await page.goto("/learn/electronics-foundations/does-not-exist");
    await expect(page.getByRole("heading", { name: "Not found" })).toBeVisible();
  });

  test("opens the Embedded C path and renders code listings in a lesson", async ({ page }) => {
    await page.goto("/learn/embedded-c-programming");
    await expect(page.getByRole("heading", { level: 1, name: "Embedded C Programming" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "C Programming for Embedded Development" })).toBeVisible();
    await page.getByRole("link", { name: /From source code to a running program/ }).first().click();
    await expect(page).toHaveURL(/\/learn\/embedded-c-programming\/the-build-process$/);
    const listing = page.locator("figure").filter({ hasText: "#define LED_COUNT 8" });
    await expect(listing).toBeVisible();
    await expect(listing.locator("figcaption")).toContainText("main.c");
    await expect(listing.locator("pre code")).toContainText("int main(void)");
  });
});

test("learner signs up, verifies theory with a checkpoint and keeps progress across sessions", async ({ page }) => {
  const email = `e2e-${test.info().project.name}-${Date.now()}@example.test`;
  const password = "e2e-password-1234";

  // Sign up.
  await page.goto("/sign-up");
  await page.getByLabel("Name").fill("E2E Learner");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByText("Welcome back")).toBeVisible();
  await expect(page.getByText(/^0 of \d+$/)).toBeVisible();

  // Start the first lesson from "Next up". Opening it records "Learning", not mastery.
  await page.getByRole("link", { name: "Start lesson", exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${lesson1}$`));
  const header = page.locator("header").filter({ has: page.getByRole("heading", { level: 1 }) });
  await expect(header.locator('[data-status="learning"]')).toBeVisible();

  // Fail the checkpoint: every question is explained, but the answer key stays hidden.
  await page.getByLabel("Volt", { exact: true }).check();
  await page.getByRole("button", { name: "Submit answers" }).click();
  await expect(page.getByText(/Not passed yet: 0 of 4 correct/)).toBeVisible();
  await expect(page.getByText("Why:")).toHaveCount(4);
  await expect(page.getByText("Correct answer:")).toHaveCount(0);
  await expect(header.locator('[data-status="learning"]')).toBeVisible();

  // Retry and pass.
  await page.getByRole("button", { name: "Try again" }).click();
  await page.getByLabel("Ampere", { exact: true }).check();
  await page.getByLabel("One joule per coulomb", { exact: true }).check();
  await page.getByLabel("From the positive terminal to the negative terminal", { exact: true }).check();
  await page.getByLabel("Answer in A").fill("2");
  await page.getByRole("button", { name: "Submit answers" }).click();
  await expect(page.getByText(/Passed: 4 of 4 correct \(100%\)/)).toBeVisible();
  await expect(page.getByText(/I = Q \/ t = 6 C \/ 3 s = 2 A/)).toBeVisible();
  await expect(header.locator('[data-status="theory_verified"]')).toBeVisible();

  // Dashboard reflects the verified lesson.
  await page.goto("/dashboard");
  await expect(page.getByText(/^1 of \d+$/)).toBeVisible();

  // Sign out (inside the menu sheet on mobile), then sign back in through a hostile ?next= value.
  if (isMobile(page)) await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/$/);
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/sign-in\?next=%2Fdashboard$/);

  await page.goto("/sign-in?next=https://evil.example/phish");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/127\.0\.0\.1:\d+\/dashboard$/);
  await expect(page.getByText(/^1 of \d+$/)).toBeVisible();

  if (isMobile(page)) {
    await expect(page.getByRole("link", { name: "Signed in as E2E Learner. Open dashboard" })).toBeVisible();
  } else {
    await expect(page.getByTestId("signed-in-name")).toHaveText("E2E Learner");
  }
});

test("sign-in shows a generic error for wrong credentials", async ({ page }) => {
  await page.goto("/sign-in");
  await page.getByLabel("Email").fill(`nobody-${Date.now()}@example.test`);
  await page.getByLabel("Password").fill("not-the-password");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.locator("form").getByRole("alert")).toHaveText("Email or password is incorrect.");
});
