import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  testMatch: "*.spec.ts",
  forbidOnly: Boolean(process.env.CI),
  use: { browserName: "chromium" },
  webServer: [
    {
      command:
        "pnpm --filter @beyond-ui/workspace exec vite preview --host 127.0.0.1 --port 4173 --strictPort",
      url: "http://127.0.0.1:4173",
    },
    {
      command:
        "pnpm exec vite preview --outDir apps/storybook/storybook-static --host 127.0.0.1 --port 6006 --strictPort",
      url: "http://127.0.0.1:6006",
    },
  ],
});
