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
        samne: {
          // Strict Brand Palette
          bg: '#050505',
          yellow: '#F9D447',
          yellowHover: '#E5C038',
          yellowLight: 'rgba(249, 212, 71, 0.12)',
          white: '#FFFFFF',
          offwhite: '#F5F5F5',
          card: '#222222',
          cardHover: '#2A2A2A',
          dark: '#171717',
          border: '#3A3A3A',
          borderLight: '#4A4A4A',
          borderFocus: '#F9D447',
          muted: '#A6A6A6',
          mutedDark: '#666666',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['var(--font-heading)', 'Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      fontSize: {
        'display-2xl': ['clamp(2.5rem, 5.5vw, 4.25rem)', { lineHeight: '1.08', letterSpacing: '-0.025em', fontWeight: '700' }],
        'display-xl': ['clamp(2rem, 4.5vw, 3.35rem)', { lineHeight: '1.12', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-lg': ['clamp(1.75rem, 4vw, 2.75rem)', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        'heading-h1': ['clamp(1.75rem, 3.5vw, 2.25rem)', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'heading-h2': ['clamp(1.5rem, 2.75vw, 1.875rem)', { lineHeight: '1.25', letterSpacing: '-0.015em', fontWeight: '700' }],
        'heading-h3': ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        'heading-h4': ['1.125rem', { lineHeight: '1.4', letterSpacing: '-0.005em', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6', letterSpacing: '-0.005em' }],
        'body-md': ['1rem', { lineHeight: '1.6', letterSpacing: '0' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0' }],
        'body-xs': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.02em' }],
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '10px',
        lg: '14px',
        xl: '18px',
        '2xl': '24px',
        full: '9999px',
      },
      boxShadow: {
        card: '0 4px 20px rgba(0, 0, 0, 0.4)',
        'card-hover': '0 12px 32px rgba(0, 0, 0, 0.65)',
        glow: '0 0 25px -4px rgba(249, 212, 71, 0.35)',
        'glow-sm': '0 0 15px -3px rgba(249, 212, 71, 0.25)',
        'glow-lg': '0 0 50px -6px rgba(249, 212, 71, 0.45)',
        'glow-border': '0 0 0 1px #F9D447, 0 0 15px -2px rgba(249, 212, 71, 0.4)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
