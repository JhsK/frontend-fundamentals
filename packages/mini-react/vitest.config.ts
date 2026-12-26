import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'mini-react',
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
  },
});
