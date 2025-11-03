/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#4E6352",
        accent: "#5E4B7A",
        "brand-emerald": "#5C7764",
        "brand-violet": "#6B58A3",
      },
      fontFamily: {
        sans: ["\"Pretendard Variable\"", "\"Pretendard\"", "\"Noto Sans KR\"", "system-ui", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 12px 40px -24px rgba(49, 40, 73, 0.45)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, rgba(78,99,82,0.95) 0%, rgba(94,75,122,0.85) 100%)",
        "card-gradient": "linear-gradient(160deg, rgba(78,99,82,0.12), rgba(94,75,122,0.18))",
      },
    },
  },
  plugins: [],
}
