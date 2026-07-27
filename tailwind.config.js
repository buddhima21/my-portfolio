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
          DEFAULT: 'var(--color-primary)',
          container: 'var(--color-primary-container)',
        },
        'on-primary': {
          DEFAULT: 'var(--color-on-primary)',
          container: 'var(--color-on-primary-container)',
        },
        surface: {
          DEFAULT: 'var(--color-surface)',
          container: {
            lowest: 'var(--color-surface-container-lowest)',
            high:    'var(--color-surface-container-high)',
          },
        },
        'on-surface': {
          DEFAULT: 'var(--color-on-surface)',
          variant: 'var(--color-on-surface-variant)',
        },
      },
      maxWidth: {
        'container-max': '1280px',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        heading: ['Sora', 'sans-serif'],
        sans:    ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
