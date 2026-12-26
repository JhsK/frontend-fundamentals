import { expect, test } from 'vitest';

test('패키지를 DOM 환경에서 불러올 수 있다', async () => {
  await expect(import('../src/index.ts')).resolves.toBeDefined();
  expect(document.body).toBeInstanceOf(HTMLElement);
});
