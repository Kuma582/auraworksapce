/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#030712",
        card: "rgba(17, 24, 39, 0.7)",
        primary: {
          DEFAULT: "#6366f1",
          hover: "#4f46e5",
          glow: "rgba(99, 102, 241, 0.15)",
        },
        secondary: {
          DEFAULT: "#a855f7",
          hover: "#9333ea",
        },
        accent: {
          emerald: "#10b981",
          rose: "#f43f5e",
          amber: "#f59e0b",
          cyan: "#06b6d4",
        },
        border: "rgba(255, 255, 255, 0.08)",
        muted: "rgba(156, 163, 175, 0.6)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "deep-space": "radial-gradient(circle at 50% 50%, #0d111d 0%, #030712 100%)",
        "glass-gradient": "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)",
      },
      boxShadow: {
        "glass-inset": "inset 0 1px 1px 0 rgba(255, 255, 255, 0.05)",
        "glass-sm": "0 8px 32px 0 rgba(0, 0, 0, 0.3)",
        "neon-violet": "0 0 20px rgba(168, 85, 247, 0.3)",
        "neon-indigo": "0 0 20px rgba(99, 102, 241, 0.3)",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        "pulse-glow": "pulseGlow 2s infinite alternate",
        "fade-in-up": "fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "float": "float 4s ease-in-out infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%": { boxShadow: "0 0 10px rgba(99, 102, 241, 0.1)" },
          "100%": { boxShadow: "0 0 25px rgba(99, 102, 241, 0.4)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(15px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
