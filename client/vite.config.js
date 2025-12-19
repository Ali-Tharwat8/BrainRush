import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // This allows you to use @/components/ instead of ../../../
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // This silences the warning by increasing the limit to 1000kB
    chunkSizeWarningLimit: 1000,
    
    // Optional: Helps split large libraries into separate files for better loading
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
      },
    },
  },
})