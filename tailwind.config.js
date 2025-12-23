/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'brand-red': 'var(--color-brand-red)',
        'brand-navy': 'var(--color-brand-navy)',
        'brand-light': 'var(--color-brand-light)',
        'bg-main': 'var(--color-bg-main)',
        'text-main': 'var(--color-text-main)',
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['"Open Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, var(--color-brand-navy) 0%, var(--color-brand-red) 100%)',
      },
    },
  },
  plugins: [],
};
