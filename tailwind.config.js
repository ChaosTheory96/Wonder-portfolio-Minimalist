/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: '#050505',
        fg: '#e8e5de',
        accent: '#c1ff00',
        'accent-2': '#ff3c00',
        'accent-3': '#00e5ff',
        muted: '#6b6b6b',
        border: '#1a1a1a',
      },
    },
  },
  plugins: [],
}
