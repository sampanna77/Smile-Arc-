/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'medical-blue': {
          DEFAULT: '#0F4C81',
          50: '#EAF2F8',
          100: '#CFE1EF',
          600: '#12588f',
          700: '#0F4C81',
          800: '#0C3D68',
          900: '#092E4F',
        },
        teal: {
          DEFAULT: '#2CB1A6',
          50: '#EBFAF8',
          600: '#2CB1A6',
          700: '#219589',
        },
        mint: {
          DEFAULT: '#DDF7F2',
        },
        section: '#F8FAFC',
        ink: '#1F2937',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'arc-gradient': 'linear-gradient(135deg, #0F4C81 0%, #2CB1A6 100%)',
        'arc-gradient-soft': 'linear-gradient(135deg, #DDF7F2 0%, #EAF2F8 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(4deg)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-500px 0' },
          '100%': { backgroundPosition: '500px 0' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '0.6' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
        drawArc: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'floatSlow 9s ease-in-out infinite',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        shimmer: 'shimmer 2.5s infinite linear',
        ripple: 'ripple 0.6s ease-out forwards',
        'draw-arc': 'drawArc 2.4s ease-out forwards',
      },
    },
  },
  plugins: [],
}
