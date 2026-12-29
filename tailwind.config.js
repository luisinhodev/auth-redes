/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/presentation/views/**/*.pug'],
  theme: {
    extend: {
      backgroundImage: {
        'footer-image': 'url("./../images/wave 2.svg")'
      },

      colors: {
        transparent: 'transparent',
        current: 'currentColor',
        white: '#fff',
        gray: {
          DEFAULT: '#a39b9b',
          light: '#F2F2F8',
          medium: '#dce0e1',
        },
        black: '#171820',
        blue: '#6c63ff',
        error: {
          DEFAULT: '#f61f1f',
          light: '#ffc9c9',
        }
      },
    },
  },
  plugins: [],
}
