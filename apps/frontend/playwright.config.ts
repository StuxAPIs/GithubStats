import { defineConfig, devices } from "@playwright/test";

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

// TEST_BROWSER picks the engine: chromium (the default, and what CI runs), webkit (Safari's engine) or firefox.
// TEST_PORT picks the dev server's port (default 4321). A dev server already running there is reused (outside CI).
// See CONTRIBUTING.md, "Safari's engine (WebKit) on Windows".
const BROWSER = process.env["TEST_BROWSER"] ?? "chromium";
const DEVICES: Record<string, string> = {
  chromium: "Desktop Chrome",
  webkit: "Desktop Safari",
  firefox: "Desktop Firefox",
};
const DEVICE = DEVICES[BROWSER];
if (!DEVICE) {
  throw new Error(
    `TEST_BROWSER must be chromium, webkit or firefox, not "${BROWSER}"`,
  );
}
const PORT = Number(process.env["TEST_PORT"] ?? 4321);
// TEST_HOST: where the dev server is (default localhost). From WSL, the Windows host's address lets the
// WebKit run reuse a dev server started on Windows, as WSL can't run this Windows install's native packages.
const HOST = process.env["TEST_HOST"] ?? "localhost";
const baseURL = `http://${HOST}:${PORT}/frontend/`;

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: "./e2e",
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env["CI"],
  /* Retry on CI only */
  retries: process.env["CI"] ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: "html",
  // The wizard is a client-only island; on a cold dev server its bundle takes a while.
  expect: { timeout: 15_000 },
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL,

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: BROWSER,
      use: { ...devices[DEVICE] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  webServer: {
    command: `pnpm run dev --port ${PORT}`,
    url: baseURL,
    reuseExistingServer: !process.env["CI"],
    // `astro dev` detaches itself in an AI-agent shell, which reads as exiting early.
    env: { ASTRO_DEV_BACKGROUND: "1" },
  },
});
