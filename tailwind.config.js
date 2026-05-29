/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-black': '#0a0a0a',
        'brand-white': '#f8f7f4',
        'brand-gray-100': '#1a1a1a',
        'brand-gray-200': '#2a2a2a',
        'brand-gray-400': '#666666',
        'brand-gray-500': '#999999',
        'brand-accent': '#c8a96e',
        'brand-accent-light': '#e8c990',
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      borderRadius: {
        'brand': '20px',
      }
    },
  },
  plugins: [],
}
