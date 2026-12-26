import { createCacheServer } from './server.ts';

const host = process.env['HOST'] ?? 'localhost';
const port = Number(process.env['PORT'] ?? 4103);

createCacheServer().listen(port, host, () => {
  console.log(`cache-server: http://${host}:${port}`);
});
