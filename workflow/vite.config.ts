import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Builds the workflow canvas into dist/workflow/, loaded on demand by dist/workflow-host.js.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: '../dist/workflow',
    emptyOutDir: true,
    cssCodeSplit: false,
    minify: 'esbuild',
    lib: { entry: 'src/main.tsx', formats: ['es'], fileName: () => 'workflow.js' },
    rollupOptions: { output: { assetFileNames: 'workflow.[ext]', inlineDynamicImports: true } },
  },
  define: { 'process.env.NODE_ENV': '"production"' },
});
