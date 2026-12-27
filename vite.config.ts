import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { myWorldApiPlugin } from './vite-api-plugin';

export default defineConfig({
  plugins: [react(), tailwindcss(), myWorldApiPlugin()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          r3f: ['@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
});
