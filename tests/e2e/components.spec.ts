import { expect, test } from "@playwright/test";
import { authStatePath } from "./auth-state";

test.describe("signed out", () => {
  test("component pages redirect to sign-in", async ({ page }) => {
    await page.goto("/components/resistor");
    await expect(page).toHaveURL(/\/sign-in\?next=%2Fcomponents%2Fresistor$/);
    await expect(page.getByRole("heading", { name: "Resistor" })).toHaveCount(0);
  });
});

test.describe("component catalog", () => {
  test.use({ storageState: async ({}, apply, testInfo) => apply(authStatePath(testInfo.project.name)) });

  test("searches by part number and filters by category", async ({ page }) => {
    await page.goto("/components");
    await expect(page.getByText("32 components")).toBeVisible();

    await page.getByRole("searchbox", { name: "Search components" }).fill("2N3904");
    await page.getByRole("button", { name: "Search" }).click();
    await expect(page).toHaveURL(/q=2N3904/);
    await expect(page.getByRole("heading", { level: 2, name: "NPN transistor" })).toBeVisible();
    await expect(page.getByText("1 of 32 components")).toBeVisible();

    await page.goto("/components");
    await page.getByRole("navigation", { name: "Filter by category" }).getByRole("link", { name: "Power sources" }).click();
    await expect(page).toHaveURL(/category=power/);
    await expect(page.getByRole("heading", { level: 2, name: "AA alkaline cell" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "CR2032 coin cell" })).toBeVisible();
    await expect(page.getByText("2 of 32 components")).toBeVisible();
  });

  test("lists the test tools and development boards", async ({ page }) => {
    await page.goto("/components");
    await page.getByRole("navigation", { name: "Filter by category" }).getByRole("link", { name: "Development boards" }).click();
    await expect(page).toHaveURL(/category=dev-board/);
    await expect(page.getByRole("heading", { level: 2, name: "Raspberry Pi Pico", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Raspberry Pi Pico 2 W", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "ESP32 dev board" })).toBeVisible();
    await expect(page.getByText("4 of 32 components")).toBeVisible();

    await page.goto("/components");
    await page.getByRole("searchbox", { name: "Search components" }).fill("logic analyzer");
    await page.getByRole("button", { name: "Search" }).click();
    await expect(page.getByRole("heading", { level: 2, name: "Logic analyzer" })).toBeVisible();
  });

  test("shows a clear message when nothing matches", async ({ page }) => {
    await page.goto("/components?q=flux-capacitor");
    await expect(page.getByRole("heading", { name: "No components match" })).toBeVisible();
    await page.getByRole("link", { name: "Show all components" }).click();
    await expect(page.getByText("32 components")).toBeVisible();
  });

  test("detail page teaches each part, its pins and its sources", async ({ page }) => {
    await page.goto("/components/led");
    await expect(page.getByRole("heading", { level: 1, name: "LED (5 mm)" })).toBeVisible();

    const parts = page.getByRole("list", { name: "Parts of the LED (5 mm)" });
    await parts.getByRole("button", { name: "Flat edge" }).click();
    await expect(parts.getByRole("button", { name: "Flat edge" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("heading", { level: 3, name: "Flat edge" })).toBeVisible();
    await expect(page.getByText("The flat marks the cathode")).toBeVisible();

    await expect(page.getByRole("rowheader", { name: "K (−)" })).toBeVisible();
    await expect(page.getByText("1.9 V typical, 2.3 V maximum")).toBeVisible();
    await expect(page.getByRole("link", { name: /WP7113ID T-1 3\/4/ })).toHaveAttribute("href", /kingbrightusa\.com/);
    await expect(page.getByRole("link", { name: "Diodes in practice" })).toBeVisible();
  });

  test("falls back to the symbol and parts list without WebGL", async ({ page }) => {
    await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
        if (type.startsWith("webgl")) return null;
        return (original as (...a: unknown[]) => RenderingContext | null).call(this, type, ...args);
      } as typeof original;
    });
    await page.goto("/components/resistor");
    await expect(page.getByText("3D view is not available in this browser")).toBeVisible();
    await page.getByRole("button", { name: "Multiplier band" }).click();
    await expect(page.getByText("Brown means × 10")).toBeVisible();
  });

  test("unknown components show not found", async ({ page }) => {
    await page.goto("/components/flux-capacitor");
    await expect(page.getByRole("heading", { name: "Component not found" })).toBeVisible();
  });
});
