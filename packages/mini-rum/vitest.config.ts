import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'mini-rum',
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
  },
});
