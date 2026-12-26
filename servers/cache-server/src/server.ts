import { createServer } from 'node:http';

export function createCacheServer() {
  return createServer((request, response) => {
    if (request.method === 'GET' && request.url === '/health') {
      response.writeHead(200, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', server: 'cache-server' }));
      return;
    }

    // TODO(07주차): Cache-Control, ETag, Last-Modified 실험용 API를 추가한다.
    response.writeHead(404, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ message: 'Not Found' }));
  });
}
