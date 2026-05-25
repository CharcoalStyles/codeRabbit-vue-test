import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{vue,ts}',
    './components/**/*.{vue,ts}',
    './layouts/**/*.{vue,ts}',
    './pages/**/*.vue',
    './composables/**/*.{ts,ts}',
    './plugins/**/*.{ts,js}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config
