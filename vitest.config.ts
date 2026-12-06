import { defineConfig } from 'vitest/config'

// Unit tests for the pure betting rules and the Pinia store (no Nuxt runtime needed).
export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
  },
})
