import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: { port: 5105, strictPort: true },
  preview: { port: 5105, strictPort: true },
});
