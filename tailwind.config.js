/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#14E1C6', // Primary Teal
          deep: '#0FB9A2',    // Deep Teal
          tint: '#D9FBF5',    // Teal Tint
        },
        status: {
          success: '#22C55E',
          warning: '#F59E0B',
          error: '#EF4444',
          info: '#38BDF8',
        },
      },
      backgroundColor: {
        'light': '#FFFFFF',
        'light-secondary': '#F7FAFA',
        'light-accent': '#D9FBF5',
        'dark': '#0B1220',
        'dark-secondary': '#111827',
        'dark-card': '#1F2933',
      },
      textColor: {
        'light-primary': '#0F172A',
        'light-secondary': '#475569',
        'light-muted': '#94A3B8',
        'dark-primary': '#E5E7EB',
        'dark-secondary': '#9CA3AF',
        'dark-muted': '#6B7280',
        'dark-contrast': '#042F2E', // For text on primary button in dark mode
      },
      borderColor: {
        'light': '#E2E8F0',
        'light-subtle': '#EDF2F7',
        'dark': '#273344',
        'dark-subtle': '#1F2937',
      },
    },
  },
  plugins: [],
};
