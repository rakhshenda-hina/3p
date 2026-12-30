import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Keep images as files so they lazy-load instead of growing the JavaScript.
  build: { assetsInlineLimit: 0, chunkSizeWarningLimit: 600 },
})
