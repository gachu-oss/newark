import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'lucide-react'],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: false,
    warmup: {
      clientFiles: [
        './src/main.jsx',
        './src/App.jsx',
        './src/routes.js',
        './src/components/Navbar.jsx',
        './src/components/Footer.jsx',
        './src/components/ui/PageHero.jsx',
        './src/pages/*.jsx',
      ],
    },
  },
});
