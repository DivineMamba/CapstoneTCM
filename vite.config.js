// import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })

import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const repositoryPath = env.VITE_BASE_PATH?.trim().replace(/^\/+|\/+$/g, '');

  return {
    base: repositoryPath ? `/${repositoryPath}/` : '/',
    plugins: [react(), tailwindcss()],
    optimizeDeps: {
      exclude: ['@tailwindcss/vite', '@tailwindcss/oxide'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
    },
  };
});