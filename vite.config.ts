import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    // Chunk limit raised for the WebGL bundle, which is lazy-loaded (only when
    // the hero <Canvas> mounts) so it never blocks first paint.
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          // NOTE: intentionally do NOT force a `three` chunk here — Three.js is
          // reached only through the dynamically-imported HeroScene, so letting
          // Vite auto-split it keeps it out of the entry's modulepreload and off
          // the critical path. We only split the eager vendor libs for caching.
          if (/framer-motion|gsap|lenis/.test(id)) return 'motion';
          if (/react-router|@remix-run\/router|history/.test(id)) return 'router';
          if (/[\\/]react-dom[\\/]|[\\/]scheduler[\\/]/.test(id)) return 'react';
        },
      },
    },
  },
});
