import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Relative base path ('./') works seamlessly on both
// https://<username>.github.io/ and https://<username>.github.io/<repo>/
export default defineConfig({
  base: './',
  plugins: [react()],
})
