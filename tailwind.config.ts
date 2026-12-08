import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#050B08',
          secondary: '#09140E',
          card: '#0D1B13',
          elevated: '#11251A',
          navy: '#0D1B13',
        },
        green: {
          primary: '#00A86B',
          secondary: '#087F50',
          subtle: '#174D35',
        },
        accent: {
          green: '#00A86B',
          emerald: '#087F50',
          blue: '#00A86B',
          cyan: '#00A86B',
        },
        fg: {
          DEFAULT: '#F4F7F5',
          light: '#A8B7AD',
          muted: '#718278',
        },
        border: {
          DEFAULT: '#1B3024',
          subtle: '#11251A',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0', transform: 'translateY(10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        blink: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0' } },
      },
    },
  },
  plugins: [],
};
export default config;
