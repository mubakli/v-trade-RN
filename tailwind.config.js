/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ea580c', // Orange-600
          foreground: '#ffffff',
        },
        background: '#fafaf9', // Stone-50
        card: '#ffffff',
        border: '#000000',
      },
      borderRadius: {
        DEFAULT: '12px', // Daha modern, yuvarlak hatlar
      },
    },
  },
  plugins: [],
}

