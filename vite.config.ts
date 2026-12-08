import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const api = `http://localhost:${env.PORT || 4000}`;
  return {
    root: 'client',
    envDir: '..',
    plugins: [react(), tailwindcss()],
    server: {
      port: 5173,
      proxy: { '/api': api, '/socket.io': { target: api, ws: true } },
    },
    build: { outDir: 'dist', emptyOutDir: true },
    test: { root: '.', include: ['server/tests/**/*.test.ts', 'client/tests/**/*.test.ts'] },
  };
});
