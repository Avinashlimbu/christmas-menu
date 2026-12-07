import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: the site is served from avinashlimbu.github.io/christmas-menu/
export default defineConfig({
  base: '/christmas-menu/',
  plugins: [react()],
})
