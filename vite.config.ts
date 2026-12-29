import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/ADA-FRONTEND/',
  devtools: { apply: 'serve' },
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules\/(react|react-dom|scheduler)\//,
            },
            {
              name: 'animation',
              test: /node_modules\/(gsap|@gsap|motion|framer-motion|motion-dom|motion-utils)\//,
            },
            {
              name: 'forms',
              test: /node_modules\/(react-hook-form|@hookform|zod)\//,
            },
            {
              name: 'i18n',
              test: /node_modules\/(i18next|react-i18next)\//,
            },
          ],
        },
      },
    },
  },
})