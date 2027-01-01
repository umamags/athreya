import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base: the built site works at an own-domain root or in any
// subfolder without rebuilding.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { port: 5177 },
  preview: { port: 4177 },
})
