/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Titulares, hero, nombres de marca — carácter editorial/institucional.
        display: ['"Newsreader"', 'ui-serif', 'Georgia', 'serif'],
        // UI, formularios, texto de cuerpo — legibilidad en pantalla.
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
