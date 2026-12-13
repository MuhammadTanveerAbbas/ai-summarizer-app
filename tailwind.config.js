/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAF9F6",
        surface: "#FFFFFF",
        subtle: "#F3F0EA",
        line: {
          DEFAULT: "#E6E1D7",
          strong: "#D6D0C3",
        },
        ink: {
          DEFAULT: "#1C1B19",
          2: "#57534B",
          3: "#767065",
        },
        accent: {
          DEFAULT: "#C2410C",
          bright: "#FB923C",
          soft: "#FCEFE6",
        },
        danger: {
          DEFAULT: "#B42318",
          soft: "#FDF0EE",
        },
      },
      fontFamily: {
        sans: ["Satoshi", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["'Instrument Serif'", "Georgia", "serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      borderRadius: {
        control: "10px",
        card: "16px",
      },
      boxShadow: {
        card: "0 1px 0 rgba(28, 27, 25, 0.03), 0 16px 40px -24px rgba(28, 27, 25, 0.22)",
      },
    },
  },
  plugins: [],
};
