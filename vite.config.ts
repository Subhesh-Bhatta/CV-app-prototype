import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Import PostCSS plugins here
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: {
      plugins: [tailwindcss, autoprefixer], // Use the imported plugins directly
    },
  },
})
