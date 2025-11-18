/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          midnight: '#050816',
          primary: '#5271ff',
          accent: '#3efce1',
          glow: '#a855f7',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-grid':
          'radial-gradient(circle at 20% 20%, rgba(62,252,225,0.25), transparent 45%), radial-gradient(circle at 80% 0%, rgba(82,113,255,0.35), transparent 40%), linear-gradient(135deg, rgba(5,8,22,0.95) 0%, rgba(9,12,34,0.95) 100%)',
      },
      boxShadow: {
        glow: '0 25px 80px rgba(82,113,255,0.35)',
      },
    },
  },
  plugins: [],
}

