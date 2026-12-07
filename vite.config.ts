import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor-charts',
              test: /node_modules[\\/](recharts|d3-|victory-vendor)/,
            },
            {
              name: 'vendor-ui',
              test: /node_modules[\\/](react|react-dom|radix-ui|@radix-ui|lucide-react)/,
            },
          ],
        },
      },
    },
  },
})
