/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        panel: '#111827',
        aura: '#3B82F6',
        arcane: '#7C3AED',
        cyan: '#06B6D4',
        shadow: '#1E3A8A',
        frost: '#F8FAFC',
        accent: '#38BDF8',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        tech: ['Orbitron', 'ui-monospace', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        sora: ['Sora', 'Inter', 'sans-serif'],
        grotesk: ['"Space Grotesk"', 'Inter', 'sans-serif'],
      },
      screens: {
        xs: '360px',
        '3xl': '1728px',
        '4xl': '2200px',
      },
      keyframes: {
        'aura-pulse': {
          '0%,100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'float-slow': {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'gradient-pan': {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        'aura-pulse': 'aura-pulse 4s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'gradient-pan': 'gradient-pan 8s ease infinite',
      },
      boxShadow: {
        aura: '0 0 40px -8px rgba(59,130,246,0.55)',
        arcane: '0 0 48px -6px rgba(124,58,237,0.5)',
      },
    },
  },
  plugins: [],
};
