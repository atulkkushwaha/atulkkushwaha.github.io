/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        'hero-display': ['"Barlow Condensed"', 'Impact', 'sans-serif'],
        'hero-mono': ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        'cartoon-display': ['Bangers', 'Impact', 'cursive'],
        'cartoon-body': ['Fredoka', '"Comic Neue"', 'system-ui', 'sans-serif'],
      },
      colors: {
        hero: {
          bg: '#060B18',
          surface: '#0D1528',
          panel: '#121E38',
          electric: '#38BDF8',
          gold: '#F59E0B',
          amber: '#FBBF24',
          text: '#F1F5F9',
          muted: '#94A3B8',
        },
        cartoon: {
          cream: '#FFFBEB',
          yellow: '#FFD23F',
          coral: '#FF595E',
          sky: '#1982C4',
          mint: '#2EC4B6',
          ink: '#141414',
        },
      },
      boxShadow: {
        comic: '6px 6px 0px #141414',
        'comic-sm': '4px 4px 0px #141414',
        'comic-lg': '10px 10px 0px #141414',
        'hero-glow': '0 0 28px rgba(56, 189, 248, 0.28)',
        'hero-gold': '0 0 24px rgba(245, 158, 11, 0.30)',
      },
    },
  },
  plugins: [],
};
