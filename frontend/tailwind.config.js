/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0284c7",
        color: "#1e2939",
        bg: "f9fafb",
      },
    },
  },
  plugins: [],
};
