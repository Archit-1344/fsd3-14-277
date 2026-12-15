import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // Keep this if you already have it
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(), // Keep this if you already have it
    tailwindcss(),
  ],
})