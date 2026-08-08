import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    sourcemap: false,
  },
  esbuild: {
    sourcemap: false,
    legalComments: 'none',
  },
  server: {
    port: 3000,
    open: false,
  },
});
