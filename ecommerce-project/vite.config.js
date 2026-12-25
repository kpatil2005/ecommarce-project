import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react({
    babel: {
      plugins: [['babel-plugin-react-compiler', { target: '19' }]],
    },
  })],
  server: {
    port: 5174,
    strictPort: true,
    // Dev proxy — only used locally. In production VITE_API_URL points directly to Render.
    proxy: {
      '/api': { target: 'http://localhost:3000', changeOrigin: true },
      '/images': { target: 'http://localhost:3000', changeOrigin: true }
    }
  },
  build: {
    // Vercel deploys the dist/ folder inside the frontend project
    outDir: 'dist'
  }
})
