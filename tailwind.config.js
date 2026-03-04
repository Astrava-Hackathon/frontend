/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        soil: 'var(--soil)',
        moss: 'var(--moss)',
        sage: 'var(--sage)',
        wheat: 'var(--wheat)',
        sky: 'var(--sky)',
        cream: 'var(--cream)',
        card: 'var(--card)',
        muted: 'var(--muted)',
        danger: 'var(--danger)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
