/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#07080a',
          secondary: '#0f1116',
          card: 'rgba(15, 17, 22, 0.7)',
        },
        accent: {
          gold: {
            DEFAULT: '#c5a880',
            hover: '#d8c09d',
            light: '#f5e6d3',
          }
        }
      },
      fontFamily: {
        ui: ['Outfit', 'sans-serif'],
        cinzel: ['Cinzel', 'serif'],
        playfair: ['Playfair Display', 'serif'],
        dancing: ['Dancing Script', 'cursive'],
        mono: ['Space Mono', 'monospace'],
      },
      boxShadow: {
        premium: '0 35px 80px -20px rgba(0, 0, 0, 0.85)',
        chassis: '0 25px 50px -10px rgba(0, 0, 0, 0.7)',
        glow: '0 0 20px rgba(197, 168, 128, 0.15)',
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding',
      }
    },
  },
  plugins: [],
}
