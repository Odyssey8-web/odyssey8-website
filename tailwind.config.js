/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {

      animation: {
        blob: "blob 7s infinite",
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
        'pulse-delay': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite 2s'

      },
      keyframes: {
        blob: {
          '0%, 100%': {
            transform: 'translate(0px, 0px) scale(1)',
          },
          '33%': {
            transform: 'translate(30px, -50px) scale(1.1)',
          },
          '66%': {
            transform: 'translate(-20px, 20px) scale(0.9)',
          },
        },

        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }


      },

      textShadow: {
        // Default stroke
        'stroke': '2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000',
        
        // Thicker stroke
        'stroke-thick': '3px 3px 0 #000, -3px -3px 0 #000, 3px -3px 0 #000, -3px 3px 0 #000',
        
        // Colored stroke
        'stroke-blue': '2px 2px 0 #1e40af, -2px -2px 0 #1e40af, 2px -2px 0 #1e40af, -2px 2px 0 #1e40af'
      },

      fontFamily: {
        dmserif: ['"DM Serif Text"', 'serif'],
        playfair: ['"Playfair Display"', 'serif'],
        poetsen: ['"Poetsen One"', 'cursive'],
        abril: ['"Abril Fatface"', 'cursive'],
        alfa: ['"Alfa Slab One"', 'cursive'],
        ancizar: ['"Ancizar Serif"', 'serif'],
        jetbrains: ['"JetBrains Mono"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
        serif: ['Cormorant', 'serif'],
      },

      colors: {
        teal: {
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
        },
        yellow: {
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        green: {
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
        blue: {
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
        },
      },
      
    },



  },
  

  plugins: [require('tailwindcss-textshadow')],
};
