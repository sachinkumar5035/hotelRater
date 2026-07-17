/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        secondary: '#0F172A',
        accent: '#F59E0B',
        background: '#F8FAFC',
        success: '#22C55E',
        error: '#EF4444',
      },
      boxShadow: {
        soft: '0 12px 40px -16px rgba(15, 23, 42, 0.22)',
      },
    },
  },
  plugins: [],
};
