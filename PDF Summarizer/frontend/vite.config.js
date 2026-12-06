import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Keep the CRA-era variable name (REACT_APP_API_BASE_URL) so existing deploy
  // settings keep working. VITE_ is Vite's default prefix.
  envPrefix: ['VITE_', 'REACT_APP_'],
  server: {
    port: 3000,
    // Replaces CRA's package.json "proxy": forward API calls to the local backend.
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
  build: {
    // Same output folder as CRA so the static-host settings don't change.
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
