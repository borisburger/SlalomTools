import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Same port as the old Create React App dev server.
    port: 3000,
    open: true,
  },
  build: {
    // The backend (backend/main.py) serves frontend/build and expects
    // compiled assets under /static/, so keep CRA's output layout.
    outDir: 'build',
    assetsDir: 'static',
  },
});
