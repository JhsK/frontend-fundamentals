import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'mini-event-loop',
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
