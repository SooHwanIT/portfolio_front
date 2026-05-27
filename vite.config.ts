import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  build: {
    // Target modern browsers — smaller output, faster parse
    target: 'es2020',
    // Split CSS per chunk so unused styles aren't loaded upfront
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // Function form handles transitive deps more reliably than the array form
        manualChunks(id) {
          if (!id.includes('node_modules')) return;

          // Three.js ecosystem — lazy-loaded by AuroraCanvas, never in initial bundle
          if (id.includes('/three/') || id.includes('@react-three/')) {
            return 'vendor-three';
          }
          // Framer Motion — used broadly but cacheable separately
          if (id.includes('framer-motion')) {
            return 'vendor-motion';
          }
          // Lenis smooth scroll
          if (id.includes('/lenis/')) {
            return 'vendor-lenis';
          }
          // Markdown pipeline — lazy-loaded via ModalContentRenderer
          if (
            id.includes('react-markdown') ||
            id.includes('/remark') ||
            id.includes('/rehype') ||
            id.includes('/unified/') ||
            id.includes('/micromark') ||
            id.includes('/vfile/') ||
            id.includes('/mdast') ||
            id.includes('/hast')
          ) {
            return 'vendor-markdown';
          }
        },
      },
    },
  },
})
