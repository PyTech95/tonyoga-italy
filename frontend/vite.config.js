import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The page is served at https://tonyoga.com/italy, so every file path in the build starts
// with /italy/. To serve it from another address, change `base` here and rebuild.
export default defineConfig({
  base: '/italy/',
  plugins: [react()],
  build: {
    outDir: 'build',
  },
})
