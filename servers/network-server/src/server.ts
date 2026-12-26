import { createServer } from 'node:http';

export function createNetworkServer() {
  return createServer((request, response) => {
    if (request.method === 'GET' && request.url === '/health') {
      response.writeHead(200, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', server: 'network-server' }));
      return;
    }

    // TODO(05주차): HTTP 요청과 응답, 응답 지연 시간, CORS 실험용 API를 추가한다.
    response.writeHead(404, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ message: 'Not Found' }));
  });
}
