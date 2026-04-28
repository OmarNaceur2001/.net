/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1e40af',
          foreground: '#ffffff',
        },
        background: '#f8fafc',
        foreground: '#0f172a',
        border: '#e2e8f0',
      },
    },
  },
  plugins: [],
}
