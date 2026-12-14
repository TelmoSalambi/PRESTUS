import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Bibliotecas em chunks próprios: mudam raramente, ficam em cache entre deploys
// e descarregam em paralelo com o código da aplicação.
const VENDOR_GROUPS = [
  { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler|react-router)[\\/]/ },
  { name: 'motion', test: /node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/ },
  { name: 'vendor', test: /node_modules[\\/]/ },
];

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: {
    port: 5173,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rolldownOptions: isSsrBuild
      ? undefined
      : { output: { codeSplitting: { groups: VENDOR_GROUPS } } },
  },
}));
