/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#080B12',
        'deep-navy': '#101827',
        electric: '#3B82F6',
        cyan: '#67E8F9',
        platinum: '#F8FAFC',
        silver: '#94A3B8',
        gold: '#D4AF37',
        'slate-dark': '#1E293B',
      },
      fontFamily: {
        space: ['"Space Grotesk"', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        editorial: '1440px',
      },
    },
  },
  plugins: [],
};
