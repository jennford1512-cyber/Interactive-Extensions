import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/Interactive-Extensions/',

  devtools: {
    apply: 'serve',
  },

  plugins: [react()],
})