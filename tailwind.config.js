/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tekbot: {
          blue: '#5865F2',    // Discord Blurple
          dark: '#313338',    // Discord Dark Background
          card: '#2B2D31',    // Discord Darker Surface
          slate: '#1E1F22',   // Discord Darkest Element
          accent: '#23A559',  // Discord Green
          purple: '#EB459E',  // Discord Fuchsia (for variety)
        }
      },
      fontFamily: {
        grotesk: ['"GG Sans"', '"Space Grotesk"', 'sans-serif'], // Prioritize GG Sans if available, fallback to Space Grotesk
        outfit: ['"GG Sans"', '"Outfit"', 'sans-serif'],
      },
      backgroundImage: {
        'aurora-gradient': 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 50%, #06B6D4 100%)',
        'aurora-mesh': 'radial-gradient(at 0% 0%, rgba(59,130,246,0.3) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(139,92,246,0.3) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(6,182,212,0.3) 0px, transparent 50%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'blob': 'blob 7s infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'scroll': 'scroll var(--animation-duration, 40s) linear infinite',
        'scroll-reverse': 'scroll-reverse var(--animation-duration, 40s) linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        shimmer: {
          from: { backgroundPosition: '0 0' },
          to: { backgroundPosition: '-200% 0' },
        },
        scroll: {
          to: { transform: 'translate(calc(-100% - 1rem))' },
        },
        'scroll-reverse': {
          from: { transform: 'translate(calc(-100% - 1rem))' },
        },
      }
    },
  },
  plugins: [],
}
