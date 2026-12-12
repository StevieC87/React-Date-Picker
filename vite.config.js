import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// The demo app; it builds to demo/ because dist/ is the npm package (vite.lib.config.js).
export default defineConfig({
  plugins: [react()],
  build: { outDir: 'demo' },
})
