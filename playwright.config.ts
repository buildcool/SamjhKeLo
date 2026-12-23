import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'e2e', fullyParallel: true, timeout: 20000, reporter: 'line',
  use: { baseURL: 'http://localhost:4392/SamjhKeLo/', serviceWorkers: 'block' },
  webServer: { command: 'node tools/serve.mjs 4392', url: 'http://localhost:4392/SamjhKeLo/', reuseExistingServer: true },
  projects: [{ name: 'phone', use: { viewport: { width: 360, height: 740 }, hasTouch: true } }, { name: 'computer', use: { viewport: { width: 1280, height: 800 }, colorScheme: 'dark' } }],
});
