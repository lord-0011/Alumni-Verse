import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  // VITE_API_URL is the full API base URL including '/api' (e.g. http://localhost:5000/api).
  // The Vite proxy target needs just the host (without the '/api' suffix), so we strip it here.
  const backendUrl = env.VITE_API_URL
    ? env.VITE_API_URL.replace(/\/api\/?$/, '')
    : 'http://localhost:5000';

  return {
    plugins: [react(), tailwindcss()],
    // Server configuration to proxy API requests
    server: {
      historyApiFallback: true,
      proxy: {
        '/api': {
          target: backendUrl, // Backend host derived from VITE_API_URL (falls back to localhost:5000)
          changeOrigin: true,
        },
      },
    },
  };
});