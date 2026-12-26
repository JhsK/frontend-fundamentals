import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'cache-server',
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
