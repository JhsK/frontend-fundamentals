import { createServer } from 'node:http';

export function createSseServer() {
  return createServer((request, response) => {
    if (request.method === 'GET' && request.url === '/health') {
      response.writeHead(200, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', server: 'sse-server' }));
      return;
    }

    // TODO(06주차): SSE 연결, 종료, 재연결, HTTP 버전 비교 실험용 API를 추가한다.
    response.writeHead(404, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ message: 'Not Found' }));
  });
}
