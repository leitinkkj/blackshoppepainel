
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
         'pulse-graph': {
          '0%, 100%': { transform: 'scaleY(1)', opacity: '0.8' },
          '50%': { transform: 'scaleY(1.05)', opacity: '1' },
        },
         'neon-breath': {
          '0%, 100%': { 'box-shadow': '0 0 10px hsl(var(--primary) / 0.4), 0 0 20px hsl(var(--primary) / 0.2)' },
          '50%': { 'box-shadow': '0 0 20px hsl(var(--primary) / 0.6), 0 0 30px hsl(var(--primary) / 0.4)' },
        },
        'glow-green': {
            '0%, 100%': { 'box-shadow': '0 0 15px #00ff8890, 0 0 5px #00ff88' },
            '50%': { 'box-shadow': '0 0 25px #00ff88, 0 0 10px #00ff88' },
        },
        'pulse-slow': {
            '0%, 100%': { opacity: '1', 'box-shadow': '0 0 0 0px hsl(var(--color-pulse) / 0.7)' },
            '50%': { opacity: '0.8' },
            '70%': { 'box-shadow': '0 0 0 5px hsl(var(--color-pulse) / 0)' },
        },
        'mascot-float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 280ms ease-out forwards',
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        'pulse-graph': 'pulse-graph 2s ease-in-out infinite',
        'neon-breath': 'neon-breath 4s ease-in-out infinite',
        'glow-green': 'glow-green 2.5s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'mascot-float': 'mascot-float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'), 
    require('tailwind-scrollbar-hide'),
    function ({ addUtilities }: { addUtilities: any }) {
      addUtilities({
        '.pause': {
          'animation-play-state': 'paused',
        },
      })
    },
  ],
};
export default config;
