import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// nigburh.github.io ist eine User-Page und liegt im Root -> base '/'
export default defineConfig({
  plugins: [react()],
  base: '/',
})
