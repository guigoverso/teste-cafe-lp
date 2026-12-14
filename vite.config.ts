import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Em dev, o formulário fala com o servidor Express (npm start em outro terminal).
      '/api': 'http://localhost:3000',
    },
  },
})
