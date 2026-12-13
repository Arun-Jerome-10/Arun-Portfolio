import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Use relative asset paths in build output (dist/index.html references ./assets/..., deployable to any subdirectory or opened directly)
  base: './',
  plugins: [react()],
  server: { host: true, port: 5173 },
})
