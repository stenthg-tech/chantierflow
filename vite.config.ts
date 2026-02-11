
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Si vous déployez sur GitHub Pages : remplacez 'nom-du-depot' par le nom de votre repo
  // base: '/nom-du-depot/', 
  build: {
    outDir: 'dist',
  },
  server: {
    port: 3000
  }
});
