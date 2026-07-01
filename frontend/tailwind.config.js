/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#2A201C", // Besi cor / arang hangat - teks & judul utama
          darker: "#1E1613",
          paper: "#FAF6F0", // Krem keramik hangat - latar belakang utama
          chili: "#C96547", // Terracotta lempung hangat - aksen utama / CTA
          chiliDark: "#A64B30", // Terracotta pekat
          turmeric: "#D1A153", // Kunyit madu - rating & badge
          herb: "#6B7F61", // Hijau sage - status "tersedia" & aksen alam
          herbSoft: "#EDF1EC", // Hijau sage lembut
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 6px 20px -4px rgba(42, 32, 28, 0.08)",
        premium: "0 12px 40px -8px rgba(42, 32, 28, 0.06), 0 4px 12px -2px rgba(42, 32, 28, 0.03)",
        glow: "0 0 24px rgba(201, 101, 71, 0.12)",
      },
      keyframes: {
        slideUp: {
          "0%": { transform: "translateY(16px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleUp: {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        "slide-up": "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 0.3s ease-out forwards",
        "scale-up": "scaleUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
      },
    },
  },
  plugins: [],
};
