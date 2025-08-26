/** @type {import('postcss').Config} */
export default {
  plugins: {
    "@tailwindcss/postcss": {},   // ✅  NEW NAME
    autoprefixer: {},            // optional with v4, but fine to keep
  },
};
