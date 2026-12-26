import {
  antipattern,
  base,
  browser,
  next,
  node,
  prettier,
  react,
  test,
} from '@fundamentals/eslint-config';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores([
    '**/dist/',
    '**/.next/',
    '**/next-env.d.ts',
    '**/coverage/',
    'playwright-report/',
    'test-results/',
  ]),
  base,
  {
    files: ['apps/*/src/**', 'packages/mini-{react,rum}/src/**'],
    ignores: ['apps/rsc-playground/**'],
    extends: [browser],
  },
  {
    files: ['apps/{memory,sse}-playground/src/**'],
    extends: [react],
  },
  {
    files: ['apps/rsc-playground/**'],
    extends: [next],
    settings: { next: { rootDir: 'apps/rsc-playground' } },
  },
  {
    files: ['servers/**', 'experiments/**', 'packages/eslint-config/**', '**/*.config.{js,ts}'],
    extends: [node],
  },
  {
    files: ['**/tests/**', '**/e2e/**', '**/*.{test,spec}.{ts,tsx}'],
    extends: [test],
  },
  {
    files: ['**/*.antipattern.{js,ts,tsx}'],
    extends: [antipattern],
  },
  prettier,
]);
