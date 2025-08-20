// tailwind.config.ts
import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#1A646E',
          100: '#E7F4D6',
          200: '#CDE8AD',
          300: '#B3DD85',
          400: '#9AD35C',
          500: '#80C833',  
          600: '#69A628',
          700: '#51801F',
          800: '#395A16',
          900: '#22370E',
        },
        ink: {
          50:  '#F3F4F6',
          100: '#E5E7EB',
          200: '#D1D5DB',
          300: '#9CA3AF',
          400: '#6B7280',
          500: '#4B5563',
          600: '#374151',
          700: '#2B2F36',
          800: '#1F2937',
          900: '#161A1E',
        },
      },
      container: { center: true, padding: '1rem' },
    },
  },
  plugins: [],
} satisfies Config
