import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative base so the site works on GitHub Pages (username.github.io/repo-name/), Netlify, or any host.
  base: './',
  plugins: [react(), tailwindcss()],
})
