import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'network-server',
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
