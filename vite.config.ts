import { defineConfig } from 'vitest/config';
import preact from '@preact/preset-vite';

// GitHub Pages serves the site at /brush-quest/.
export default defineConfig({
  base: '/brush-quest/',
  plugins: [preact()],
  test: { environment: 'node' },
});
