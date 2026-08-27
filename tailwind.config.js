/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'azul': '#415fff',
        'azul-claro': '#546fff',
        'azul-tinta': '#eef1ff',
        'tinta': '#242933',
        'tinta-2': '#73859f',
        'cinza': '#f5f7fa',
        'cinza-2': '#f0f2f5',
        'linha': '#e9edf5',
        'branco': '#ffffff',
        'escuro': '#161b26',
      }
    },
  },
  plugins: [],
}
