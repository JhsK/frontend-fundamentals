import { createNetworkServer } from './server.ts';

const host = process.env['HOST'] ?? 'localhost';
const port = Number(process.env['PORT'] ?? 4101);

createNetworkServer().listen(port, host, () => {
  console.log(`network-server: http://${host}:${port}`);
});
