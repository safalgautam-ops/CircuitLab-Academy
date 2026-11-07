import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3100);
const baseURL = `http://127.0.0.1:${PORT}`;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL, trace: "on-first-retry" },
  projects: [
    // Signs up one learner per device project and saves the session for the signed-in tests.
    { name: "setup-desktop", testMatch: /auth\.setup\.ts/, use: { ...devices["Desktop Chrome"] } },
    { name: "setup-mobile", testMatch: /auth\.setup\.ts/, use: { ...devices["Pixel 7"] } },
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] }, dependencies: ["setup-desktop"] },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"] }, dependencies: ["setup-mobile"] },
  ],
  webServer: {
    // Tests run against a production build for realistic behaviour.
    command: `bun run build && bun run start --hostname 127.0.0.1 --port ${PORT}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
    // Auth origin must match the URL the browser uses; other values come from .env.
    env: { BETTER_AUTH_URL: baseURL },
  },
});
