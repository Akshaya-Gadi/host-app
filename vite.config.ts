import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
  },
  // Only ONE copy of React must be in the final bundle. The modules declare
  // react/react-dom as peerDependencies so npm dedupes them — this just makes
  // Vite's dev-mode pre-bundler happy.
  optimizeDeps: {
    include: ['react', 'react-dom', 'react/jsx-runtime'],
  },
});
