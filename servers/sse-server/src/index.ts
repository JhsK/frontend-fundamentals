import { createSseServer } from './server.ts';

const host = process.env['HOST'] ?? 'localhost';
const port = Number(process.env['PORT'] ?? 4102);

createSseServer().listen(port, host, () => {
  console.log(`sse-server: http://${host}:${port}`);
});
