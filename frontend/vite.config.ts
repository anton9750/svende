import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // #github-pages - A project site (https://<user>.github.io/<repo>/) is
  // served from a subpath, so every asset/route must be prefixed with it.
  // Change "/fithub-fullstack/" to match your actual repository name.
  base: '/fithub-fullstack/',
})
