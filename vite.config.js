import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const repoName = process.env.GITHUB_REPOSITORY?.split('/').pop();
const pagesBase = process.env.VITE_BASE_PATH
  || (process.env.GITHUB_ACTIONS && repoName ? `/${repoName}/` : '/Vincent-Luhanga/');

export default defineConfig({
  base: process.env.NODE_ENV === 'production' ? pagesBase : '/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Motion in its own long-cached file, apart from the site's code.
        manualChunks(id) {
          if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) return 'motion';
        },
      },
    },
  },
});
