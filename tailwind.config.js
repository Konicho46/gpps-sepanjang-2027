/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Deep Navy — tenang, elegan, dan berwibawa
        navy: {
          50: "#f1f4f8",
          100: "#dfe6f0",
          200: "#c0cde0",
          300: "#94abc9",
          400: "#6382ac",
          500: "#41628e",
          600: "#2e4b73",
          700: "#213a5c",
          800: "#172c48",
          900: "#0f2138",
          950: "#091525",
        },
        // Muted Steel Blue — selaras dengan biru logo GPPS namun lembut (tidak nyetrong)
        slateBlue: {
          50: "#f2f6fa",
          100: "#e2ebf4",
          200: "#c7d8e9",
          300: "#9dbad6",
          400: "#6f95bc",
          500: "#4f77a0",
          600: "#3c5f85",
          700: "#314d6c",
          800: "#2b425b",
          900: "#26384d",
        },
        // Warm Muted Gold — selaras dengan matahari & Alkitab pada logo GPPS
        gold: {
          50: "#fbf7ea",
          100: "#f5eacc",
          200: "#ebd399",
          300: "#dfb860",
          400: "#d4a23a",
          500: "#bd8b28",
          600: "#9b6f20",
          700: "#7d561d",
        },
        // Subtle Crimson — aksen tipis terinspirasi dari salib merah logo GPPS
        crimson: {
          50: "#fbf2f2",
          100: "#f6e1e2",
          500: "#b53b42",
          600: "#9c2f36",
          700: "#82252b",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        serif: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        script: ['"Caveat"', "cursive"],
      },
    },
  },
  plugins: [],
};
