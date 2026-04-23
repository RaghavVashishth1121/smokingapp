/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        system: {
          black: "#050505",
          blue: "#00EEFF",
          purple: "#8A2BE2",
        }
      },
      fontFamily: {
        tech: ['"Rajdhani"', 'sans-serif'],
      },
      animation: {
        pulseNeon: 'pulseNeon 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        shake: 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both',
      },
      keyframes: {
        pulseNeon: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 10px #00EEFF', borderColor: '#00EEFF' },
          '50%': { opacity: '.8', boxShadow: '0 0 2px #00EEFF', borderColor: '#00ccff' },
        },
        shake: {
          '10%, 90%': { transform: 'translate3d(-1px, 0, 0)' },
          '20%, 80%': { transform: 'translate3d(2px, 0, 0)' },
          '30%, 50%, 70%': { transform: 'translate3d(-4px, 0, 0)' },
          '40%, 60%': { transform: 'translate3d(4px, 0, 0)' }
        }
      }
    },
  },
  plugins: [],
}
