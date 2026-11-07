import { expect, test, type Page } from "@playwright/test";

const appRoutes = [
  { path: "/dashboard", heading: "Dashboard", label: "Dashboard" },
  { path: "/learn", heading: "Learn", label: "Learn" },
  { path: "/components", heading: "Components", label: "Components" },
  { path: "/circuit-lab", heading: "Circuit Lab", label: "Circuit Lab" },
  { path: "/hardware-lab", heading: "Hardware Hacking Lab", label: "Hardware Hacking Lab" },
] as const;

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1280) < 768;

async function openNav(page: Page) {
  if (isMobile(page)) {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
  }
  return isMobile(page)
    ? page.getByRole("dialog").getByRole("navigation", { name: "Primary" })
    : page.getByRole("navigation", { name: "Primary" });
}

test("landing page renders and links to the dashboard", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Learn electronics");
  await page.getByRole("link", { name: "Open dashboard" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { level: 1, name: "Dashboard" })).toBeVisible();
});

for (const route of appRoutes) {
  test(`${route.path} renders its heading`, async ({ page }) => {
    const response = await page.goto(route.path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: route.heading })).toBeVisible();
  });
}

test("primary navigation reaches every section and marks the current page", async ({ page }) => {
  await page.goto("/dashboard");
  for (const route of appRoutes) {
    const nav = await openNav(page);
    await nav.getByRole("link", { name: route.label }).click();
    await expect(page).toHaveURL(new RegExp(`${route.path}$`));
    await expect(page.getByRole("heading", { level: 1, name: route.heading })).toBeVisible();
    if (isMobile(page)) await expect(page.getByRole("dialog")).toBeHidden();
    const navAfter = await openNav(page);
    await expect(navAfter.getByRole("link", { name: route.label })).toHaveAttribute(
      "aria-current",
      "page",
    );
    if (isMobile(page)) await page.keyboard.press("Escape");
  }
});

test("skip link moves focus to the main content", async ({ page }) => {
  await page.goto("/learn");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

test("unsupported sections are not shown as dead navigation", async ({ page }) => {
  await page.goto("/dashboard");
  const nav = await openNav(page);
  for (const future of ["Hardware", "Protocols", "Security Lab", "Notebook"]) {
    await expect(nav.getByRole("link", { name: future, exact: true })).toHaveCount(0);
  }
});
