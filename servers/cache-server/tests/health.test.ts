import { once } from 'node:events';
import { expect, onTestFinished, test } from 'vitest';
import { createCacheServer } from '../src/server.ts';

test('GET /health는 서버가 정상임을 알려 준다', async () => {
  const server = createCacheServer();
  onTestFinished(() => {
    server.close();
  });
  server.listen(0, 'localhost');
  await once(server, 'listening');
  const address = server.address();
  if (address === null || typeof address === 'string') {
    throw new Error('서버 포트를 확인할 수 없습니다.');
  }

  const response = await fetch(`http://localhost:${address.port}/health`);

  expect(response.status).toBe(200);
  await expect(response.json()).resolves.toEqual({ status: 'ok', server: 'cache-server' });
});
