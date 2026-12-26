import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'mini-scheduler',
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
