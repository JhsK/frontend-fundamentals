import { defineConfig, devices } from '@playwright/test';

const apps = [
  { name: 'worker-playground', url: 'http://localhost:5101' },
  { name: 'event-loop-playground', url: 'http://localhost:5102' },
  { name: 'memory-playground', url: 'http://localhost:5103' },
  { name: 'network-playground', url: 'http://localhost:5104' },
  { name: 'sse-playground', url: 'http://localhost:5105' },
  { name: 'cache-playground', url: 'http://localhost:5106' },
  { name: 'rendering-playground', url: 'http://localhost:5107' },
  { name: 'performance-playground', url: 'http://localhost:5108' },
  { name: 'react-playground', url: 'http://localhost:5109' },
  { name: 'rsc-playground', url: 'http://localhost:3101' },
];

const servers = [
  { name: 'network-server', url: 'http://localhost:4101/health' },
  { name: 'sse-server', url: 'http://localhost:4102/health' },
  { name: 'cache-server', url: 'http://localhost:4103/health' },
];

const isCI = Boolean(process.env['CI']);

export default defineConfig({
  testDir: '.',
  forbidOnly: isCI,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    ...devices['Desktop Chrome'],
    trace: 'retain-on-failure',
  },
  projects: apps.map(({ name, url }) => ({
    name,
    testMatch: ['e2e/smoke.spec.ts', `apps/${name}/e2e/**/*.spec.ts`],
    use: { baseURL: url },
  })),
  webServer: [...apps, ...servers].map(({ name, url }) => ({
    name,
    command: `pnpm --filter @fundamentals/${name} dev`,
    url,
    reuseExistingServer: !isCI,
  })),
});
