/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "custom-bg": "url('/better-client/src/images/bg.svg')",
      },
      scale: {
        175: "1.75",
        200: "2",
        250: "2.5",
      },
      fontFamily: {
        sans: ["var(--font-rubik)", "sans-serif"],
      },
    },

    keyframes: {
      pop: {
        "0%, 100%": { transform: "scale(1)" },
        "50%": { transform: "scale(1.2)" },
      },
    },
    animation: {
      pop: "pop 1.8s ease-in-out",
    },
  },

  daisyui: {
    themes: [
      {
        mytheme: {
          primary: "#50AA1B",

          secondary: "#DEF9EC",

          accent: "#FFD200",

          neutral: "#e9f5e3",

          "base-100": "#FFFFFF",

          info: "#FF534D",

          success: "#00A96E",

          warning: "#F57223",

          dark: "#475569",

          error: "#F87272",
        },
      },
    ],
    screens: {
      sm: "480px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
  },
  plugins: [require("daisyui"), require("tailwind-scrollbar-hide")],
};
