import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8EC",
        sand: "#F7ECD7",
        emeralddeep: "#065F46",
        emeraldbrand: "#047857",
        limebrand: "#A3E635",
        coral: "#FF6B57",
      },
      fontFamily: { sans: ["var(--font-jakarta)", "ui-sans-system", "system-ui", "sans-serif"] },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        fadeUp: { "0%": { opacity: "0", transform: "translateY(12px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        stepbar: { "0%": { width: "0%" }, "100%": { width: "100%" } },
        fillin: { "0%": { width: "0%" }, "100%": { width: "100%" } },
        caret: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
        toast: { "0%": { opacity: "0", transform: "translate(-50%,-6px)" }, "15%": { opacity: "1", transform: "translate(-50%,0)" }, "85%": { opacity: "1" }, "100%": { opacity: "0" } },
        pop: { "0%": { transform: "scale(.92)" }, "60%": { transform: "scale(1.04)" }, "100%": { transform: "scale(1)" } },
        pingSlow: { "0%": { boxShadow: "0 0 0 0 rgba(255,107,87,.55)" }, "100%": { boxShadow: "0 0 0 16px rgba(255,107,87,0)" } },
        press: { "40%": { transform: "scale(.93)" } },
        tapmove: {
          "0%": { opacity: "0", transform: "translate(26px,20px) scale(.6)" },
          "35%": { opacity: "1", transform: "translate(0,0) scale(1)" },
          "55%": { transform: "scale(.75)", boxShadow: "0 0 0 0 rgba(255,107,87,.5)" },
          "75%": { transform: "scale(1)", boxShadow: "0 0 0 14px rgba(255,107,87,0)" },
          "100%": { opacity: "0", transform: "scale(1)" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        marquee: "marquee 22s linear infinite",
        fadeUp: "fadeUp .5s ease both",
        stepbar: "stepbar linear both",
        fillin: "fillin 1.3s ease forwards",
        caret: "caret 1s step-end infinite",
        toast: "toast 3s ease both",
        pop: "pop .45s ease both",
        "ping-slow": "pingSlow 1.4s cubic-bezier(0,0,.2,1) infinite",
        press: "press .45s ease both",
        tapmove: "tapmove 1.5s ease both",
      },
    },
  },
  plugins: [],
};
export default config;
