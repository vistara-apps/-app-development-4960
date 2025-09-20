/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 30% 95%)',
        accent: 'hsl(180 70% 50%)',
        primary: 'hsl(220 80% 45%)',
        surface: 'hsl(210 20% 100%)',
        'text-primary': 'hsl(210 30% 20%)',
        'text-secondary': 'hsl(210 20% 35%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(210, 30%, 10%, 0.12)',
        'modal': '0 16px 40px hsla(210, 30%, 10%, 0.20)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.22,1,0.36,1)',
      },
      transitionDuration: {
        'fast': '150ms',
        'base': '250ms',
        'slow': '400ms',
      },
    },
  },
  plugins: [],
}