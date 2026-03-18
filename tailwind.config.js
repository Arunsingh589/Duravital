/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#D62828',
          'dark-red': '#9E1B1B',
          'off-white': '#F8F6F3',
          'section-bg': '#EEEAE5',
          text: '#111111',
          muted: '#6B6B6B',
          footer: '#0E0E0E',
        },
      },
      fontFamily: {
        heading: ['"Bebas Neue"', 'cursive'],
        oswald: ['Oswald', 'sans-serif'],
        anton: ['Anton', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
      },
      fontSize: {
        'hero': ['clamp(3.5rem, 10vw, 9rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'hero-sm': ['clamp(2.5rem, 7vw, 6rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'section': ['clamp(2rem, 5vw, 4rem)', { lineHeight: '1.1' }],
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #111111 0%, #1a1a1a 50%, #0E0E0E 100%)',
        'red-gradient': 'linear-gradient(135deg, #D62828 0%, #9E1B1B 100%)',
        'shimmer-gradient': 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
      },
      boxShadow: {
        'red': '0 4px 24px rgba(214, 40, 40, 0.4)',
        'red-lg': '0 8px 48px rgba(214, 40, 40, 0.5)',
        'card': '0 8px 32px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 20px 60px rgba(0, 0, 0, 0.18)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.12)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
