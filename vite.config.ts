import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import legacy from '@vitejs/plugin-legacy';

export default defineConfig({
  plugins: [
    react(),
    legacy({
      targets: [
        'defaults',
        'Android >= 5',
        'Chrome >= 49',
        'ChromeAndroid >= 49',
        'iOS >= 10',
        'Safari >= 10',
        'Samsung >= 5',
        'Firefox >= 52',
        'Edge >= 16',
      ],
      modernPolyfills: true,
    }),
  ],
  build: {
    cssTarget: 'chrome49',
  },
});
