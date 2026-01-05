/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./App.tsx",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#38e07b",
        "primary-hover": "#2ccb6b",
        "text-main": "#1e293b",
        "text-muted": "#64748b",
        "primary-dark": "#2abf64",
        "text-secondary": "#64748b",
      },
      fontFamily: {
  display: ["SplineRegular"],
  "display-medium": ["SplineMedium"],
  "display-semibold": ["SplineSemiBold"],
  "display-bold": ["SplineBold"],
},
    },
  },
  plugins: [],
}