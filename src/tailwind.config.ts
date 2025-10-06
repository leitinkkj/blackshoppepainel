
import type {Config} from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
       backgroundImage: {
        'grid-pattern': "url('https://i.imgur.com/Q2JjW22.png')",
        'radial-gradient': 'radial-gradient(ellipse at center, var(--gradient-color) 0%, transparent 70%)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        orbitron: ['var(--font-orbitron)', 'sans-serif'],
        audiowide: ['var(--font-audiowide)', 'sans-serif'],
        headline: ['var(--font-orbitron)', 'sans-serif'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: 'hsl(var(--card))',
        'card-foreground': 'hsl(var(--card-foreground))',
        popover: 'hsl(var(--popover))',
        'popover-foreground': 'hsl(var(--popover-foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        'bk-success': 'hsl(var(--bk-success))',
        'bk-alert': 'hsl(var(--bk-alert))',
      },
      borderRadius: {
        '2xl': `calc(var(--radius) + 6px)`,
        xl: `var(--radius)`,
        lg: `calc(var(--radius) - 4px)`,
        md: `calc(var(--radius) - 6px)`,
        sm: `calc(var(--radius) - 8px)`,
      },
      boxShadow: {
        DEFAULT: '0 10px 30px rgba(0,0,0,.45)',
        glow: '0 0 18px hsl(var(--primary) / 0.35)',
      },
      dropShadow: {
        glow: '0 0 8px hsl(var(--primary) / 0.7)',
      },
      transitionDuration: {
        fast: '160ms',
        med: '280ms',
        slow: '420ms',
      },
      keyframes: {
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
         'button-pulse': {
          '0%, 100%': { transform: 'scale(1)', 'box-shadow': '0 0 10px hsl(var(--primary)/0.5)' },
          '50%': { transform: 'scale(1.05)', 'box-shadow': '0 0 20px hsl(var(--primary)/0.8)' },
        },
         'neon-breath': {
          '0%, 100%': { 'box-shadow': '0 0 10px hsl(var(--primary) / 0.2)' },
          '50%': { 'box-shadow': '0 0 20px hsl(var(--primary) / 0.4)' },
        },
        'glow-green': {
            '0%, 100%': { 'box-shadow': '0 0 10px #00ff8880' },
            '50%': { 'box-shadow': '0 0 20px #00ff88' },
        },
        'scan-line-text': {
          '0%': { 'clip-path': 'inset(0% 0 100% 0)' },
          '10%': { 'clip-path': 'inset(0% 0 90% 0)' },
          '20%': { 'clip-path': 'inset(10% 0 80% 0)' },
          '30%': { 'clip-path': 'inset(20% 0 70% 0)' },
          '40%': { 'clip-path': 'inset(30% 0 60% 0)' },
          '50%': { 'clip-path': 'inset(40% 0 50% 0)' },
          '60%': { 'clip-path': 'inset(50% 0 40% 0)' },
          '70%': { 'clip-path': 'inset(60% 0 30% 0)' },
          '80%': { 'clip-path': 'inset(70% 0 20% 0)' },
          '90%': { 'clip-path': 'inset(80% 0 10% 0)' },
          '100%': { 'clip-path': 'inset(90% 0 0% 0)' },
        },
        'bubble-enter': {
          from: { opacity: '0', transform: 'scale(0.9) translateY(5px)' },
          to: { opacity: '1', transform: 'scale(1) translateY(0)' },
        }
      },
      animation: {
        'fade-in-up': 'fade-in-up 280ms ease-out forwards',
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        'button-pulse': 'button-pulse 2s infinite',
        'neon-breath': 'neon-breath 4s ease-in-out infinite',
        'glow-green': 'glow-green 2.5s ease-in-out infinite',
        'bubble-enter': 'bubble-enter 200ms ease-out forwards',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'), 
    require('tailwind-scrollbar-hide'),
    function ({ addUtilities }: { addUtilities: any }) {
      addUtilities({
        '.scan-line-text::before': {
          content: 'attr(data-text)',
          position: 'absolute',
          top: '0',
          left: '0',
          width: '100%',
          height: '100%',
          color: 'hsl(var(--bk-blue))',
          overflow: 'hidden',
          'animation': 'scan-line-text 3s linear infinite',
          opacity: '0',
        },
        '.group:hover .scan-line-text::before': {
            opacity: '1',
        },
        '.pause': {
          'animation-play-state': 'paused',
        },
      })
    },
  ],
};
export default config;
