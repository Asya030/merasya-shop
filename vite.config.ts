import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Im Dev-Modus leitet Vite alle /api-Aufrufe an den lokalen Express-Server (server/dev.ts) weiter.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:4242' },
  },
});
