/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        horizon: {
          bg: '#000000',
          text: '#FFFFFF',
          secondary: '#B3B3B3',
          accent: '#B98AFF',
          glow: 'rgba(185, 138, 255, 0.3)',
          error: '#FF4D4D',
        },
      },
      fontFamily: {
        mono: ['IBM Plex Mono', 'Space Mono', 'monospace'],
      },
      animation: {
        'breathe': 'breathe 4s ease-in-out infinite',
        'pulse-dot': 'pulse-dot 3s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
        'fade-in': 'fade-in 1s ease-out',
        'grid-shift': 'grid-shift 20s linear infinite',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.1)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'grid-shift': {
          '0%': { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(20px, 20px)' },
        },
      },
    },
  },
  plugins: [],
};

