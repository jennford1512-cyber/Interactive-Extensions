import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Use the correct base path for each hosting platform
export default defineConfig({
  base: process.env.NETLIFY
    ? '/'
    : '/Interactive-Extensions/',

  plugins: [react()],
})