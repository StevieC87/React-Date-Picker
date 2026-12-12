import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The npm package: `npm run build:lib` writes dist/. `vite.config.js` stays the demo app.
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/datepicker/index.js',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
      cssFileName: 'style',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      // Hooks inside: the Next.js App Router must treat it as a client component.
      output: { exports: 'named', banner: '"use client";' },
    },
    copyPublicDir: false,
  },
})
