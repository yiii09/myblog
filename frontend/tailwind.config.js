/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  corePlugins: {
    preflight: false
  },
  theme: {
    extend: {
      colors: {
        ink: '#243044',
        paper: '#fbfaf7',
        accent: '#b4533a'
      }
    }
  },
  plugins: []
}
