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
        'mystic': {
          900: '#0a0a0f',
          800: '#12121a',
          700: '#1a1a25',
          600: '#252535',
          500: '#353545',
        },
        'accent': {
          purple: '#8b5cf6',
          cyan: '#06b6d4',
          gold: '#f59e0b',
          red: '#ef4444',
        }
      },
    },
  },
  plugins: [],
}
