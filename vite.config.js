import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path assumes it may later live at ai-lab.in/athreya/ (same pattern as
// healthcare / religion). Change to '/' if it gets its own domain.
export default defineConfig({
  plugins: [react()],
  base: '/athreya/',
  server: { port: 5177 },
  preview: { port: 4177 },
})
