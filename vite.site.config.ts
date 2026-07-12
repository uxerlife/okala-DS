import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Separate config for running/building the design-system documentation
// site (this repo's own README-able app). `vite.config.ts` stays dedicated
// to building the distributable @make-kits/okala-dessignsystem package —
// keep the two build targets independent so one doesn't leak into the other.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  assetsInclude: ['**/*.svg', '**/*.csv'],
  build: {
    outDir: 'site-dist',
  },
})
