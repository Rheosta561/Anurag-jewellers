/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          500: "#D4AF37",
          600: "#C5A227"
        },
        dark: "#0F0F0F",
        rose: "#B76E79"
      },
      boxShadow: {
        glow: "0 0 40px rgba(212, 175, 55, 0.18)",
        soft: "0 20px 60px rgba(0,0,0,0.15)"
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"]
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #D4AF37 0%, #C5A227 40%, #F5E6B3 100%)",
        "rose-gradient": "linear-gradient(135deg, #F6D4D9 0%, #B76E79 100%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" }
        },
        sparkle: {
          "0%, 100%": { opacity: 0.2, transform: "scale(0.9)" },
          "50%": { opacity: 0.9, transform: "scale(1.05)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 8s ease-in-out infinite",
        sparkle: "sparkle 4s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
