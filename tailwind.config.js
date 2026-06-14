/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg':       '#050810',
        'bg2':      '#080d1a',
        'surface':  '#0d1526',
        'card':     '#111d35',
        'primary':  '#2563EB',
        'accent':   '#38BDF8',
        'glow':     '#0EA5E9',
        'violet':   '#7C3AED',
        'teal':     '#14B8A6',
        'muted':    '#8BA4C8',
        'ctext':    '#E8F0FE',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
        ui:      ['Space Grotesk', 'sans-serif'],
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50':        { opacity: '0.5', transform: 'scale(0.7)' },
        },
        'orb-float': {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%':       { transform: 'translateY(-30px) scale(1.05)' },
        },
        'scroll-track': {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%':       { 'background-position': '100% 50%' },
        },
        'shimmer': {
          '0%':   { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'pulse-dot':    'pulse-dot 2s infinite',
        'orb-float':    'orb-float 8s ease-in-out infinite',
        'orb-float-r':  'orb-float 10s ease-in-out infinite reverse',
        'scroll-track': 'scroll-track 30s linear infinite',
        'gradient-x':   'gradient-x 4s ease infinite',
        'shimmer':      'shimmer 2s infinite',
      },
      backgroundSize: {
        '200%': '200% 200%',
      },
    },
  },
  plugins: [],
}
