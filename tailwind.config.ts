import type { Config } from "tailwindcss";

/** Colors are RGB triplets in CSS variables so `bg-ink/10` style opacity works in both themes. */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: token("paper"),
        ink: token("ink"),
        muted: token("muted"),
        card: token("card"),
        red: token("red"),
        "on-red": token("on-red"),
        deep: token("deep"),
        "on-deep": token("on-deep"),
      },
      borderColor: {
        line: "rgb(var(--ink) / 0.12)",
      },
      fontFamily: {
        display: ["var(--font-anton)", "Impact", "sans-serif"],
        sans: ["var(--font-grotesk)", "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: {
          from: { transform: "translate3d(0,0,0)" },
          to: { transform: "translate3d(-50%,0,0)" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 30s) linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
