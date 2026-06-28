import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 60px rgba(34, 211, 238, .28)',
      },
      animation: {
        orbit: 'orbit 16s linear infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        orbit: { to: { transform: 'rotate(360deg)' } },
        pulseGlow: { '0%,100%': { opacity: '.65' }, '50%': { opacity: '1' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } }
      }
    },
  },
  plugins: [],
};
export default config;
