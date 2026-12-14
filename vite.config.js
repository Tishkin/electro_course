import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' — относительные пути к ресурсам. Сайт работает и на
// https://<user>.github.io/<repo>/, и на своём домене без правок конфига.
// Навигация по курсу идёт через #hash, поэтому 404.html для GitHub Pages не нужен.
export default defineConfig({
  plugins: [react()],
  base: './',
})
