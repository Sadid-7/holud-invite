import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
// "framer" is only used for Framer-editor helpers; a tiny stand-in file replaces it here.
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { framer: path.resolve(__dirname, 'src/framer-shim.js') } },
})
