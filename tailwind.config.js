/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#05070a',
        'surface-deck': '#0c1018',
        'surface-card': '#141b29',
        'accent-violet': '#8b5cf6',
        'accent-cyan': '#06b6d4',
        'accent-emerald': '#10b981',
        'border-deck': '#1e2b42',
      },
    },
  },
  plugins: [],
}
