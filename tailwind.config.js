/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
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
