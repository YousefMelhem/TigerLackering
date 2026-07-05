import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#070d1a',
        navy: '#0b1326',
        panel: '#121b31',
        panel2: '#1a2438',
        line: '#354258',
        blue: {
          DEFAULT: '#007aff',
          100: '#dbe8ff',
          200: '#9ebcff',
          300: '#65a3ff'
        },
        safety: '#ff5a00',
        mint: '#39e58f'
      },
      fontFamily: {
        sans: ['Hanken Grotesk', 'ui-sans-serif', 'system-ui'],
        mono: ['Share Tech Mono', 'ui-monospace', 'SFMono-Regular']
      },
      borderRadius: {
        DEFAULT: '4px'
      }
    }
  }
}
