/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Dark theme tokens preserved for /personal/*
        bg: '#08080a',
        elev: '#131316',
        elev2: '#1c1c20',
        ink: '#f5f5f7',
        muted: '#8a8a92',
        blue: '#5c86ff',
        bluedim: '#2c3f7a',
        copper: '#e39a68',
        line: 'rgba(255,255,255,0.10)',
        ok: '#7fd9b9',

        // High-contrast Framer public visual system tokens
        navy: '#030914',
        inkdark: '#050B14',
        slateink: '#526071',
        ice: '#F3F7FA',
        hairline: '#E2E8F0',
        cyanbrand: '#00C4F4',
        cyanglow: '#00D8FF',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
