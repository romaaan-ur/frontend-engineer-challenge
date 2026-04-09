import { defineConfig, devices } from "@playwright/test";


export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  retries: 1,
  workers: undefined,
  reporter: "html",
  use: {
    baseURL: "http://localhost:5173",

    trace: "retain-on-failure",
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },

    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },

    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],

  webServer: {
    command: "yarn run dev",
    url: "http://localhost:5173",
    reuseExistingServer: false,
  },
});
