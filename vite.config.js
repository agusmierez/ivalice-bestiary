import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/ivalice-bestiary/',
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://moogleapi.com',
        changeOrigin: true,
      },
    },
  },
})
