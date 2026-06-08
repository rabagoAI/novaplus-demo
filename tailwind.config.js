/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'nova-black': '#0a0a0a',
        'nova-orange': '#ff6b35',
        'nova-anthracite': '#2a2a2a',
      },
      fontFamily: {
        'space': ['"Space Grotesk"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
