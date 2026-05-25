import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
  resolve: {
    alias: {
      // Reanimated and GH have RN-specific entry points; redirect to mocks.
      'react-native-reanimated': new URL('./vitest.setup.ts', import.meta.url).pathname,
    },
  },
});
