import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ isSsrBuild }) => ({
  // Relative URLs, so one build works at a domain root and under /portfolio/ on GitHub Pages.
  base: './',
  plugins: [react(), tailwindcss()],
  build: { copyPublicDir: !isSsrBuild },
  server: { port: 5173 },
}));
