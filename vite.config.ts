import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    // Esta línea es la magia que arregla el "Invalid hook call"
    dedupe: ['react', 'react-dom'],
  }
})