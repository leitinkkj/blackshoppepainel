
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
        'glitch': {
            '0%, 100%': { transform: 'none', opacity: '1' },
            '25%': { transform: 'skewX(0.5deg) translateX(1px)', opacity: '0.9' },
            '50%': { transform: 'skewX(-0.5deg) translateX(-1px)', opacity: '1' },
            '75%': { transform: 'skewX(0.2deg) translateX(1px)', opacity: '0.95' },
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
        'icon-float-1': {
          '0%, 100%': { transform: 'translateY(0) translateX(0) rotate(0deg)' },
          '25%': { transform: 'translateY(-10px) translateX(5px) rotate(5deg)' },
          '50%': { transform: 'translateY(5px) translateX(-5px) rotate(-5deg)' },
          '75%': { transform: 'translateY(-5px) translateX(10px) rotate(3deg)' },
        },
        'icon-float-2': {
          '0%, 100%': { transform: 'translateY(0) translateX(0) rotate(0deg)' },
          '25%': { transform: 'translateY(8px) translateX(-6px) rotate(-4deg)' },
          '50%': { transform: 'translateY(-12px) translateX(4px) rotate(6deg)' },
          '75%': { transform: 'translateY(4px) translateX(-8px) rotate(-2deg)' },
        },
        'icon-float-3': {
          '0%, 100%': { transform: 'translateY(0) translateX(0) rotate(0deg)' },
          '25%': { transform: 'translateY(-15px) translateX(-5px) rotate(8deg)' },
          '50%': { transform: 'translateY(10px) translateX(10px) rotate(-10deg)' },
          '75%': { transform: 'translateY(-8px) translateX(-12px) rotate(5deg)' },
        },
        'icon-float-4': {
          '0%, 100%': { transform: 'translateY(0) translateX(0) rotate(0deg)' },
          '25%': { transform: 'translateY(12px) translateX(8px) rotate(-7deg)' },
          '50%': { transform: 'translateY(-10px) translateX(-10px) rotate(9deg)' },
          '75%': { transform: 'translateY(6px) translateX(5px) rotate(-3deg)' },
        },
         'neon-breath': {
          '0%, 100%': { 'box-shadow': '0 0 10px hsl(var(--primary) / 0.4), 0 0 20px hsl(var(--primary) / 0.2)' },
          '50%': { 'box-shadow': '0 0 20px hsl(var(--primary) / 0.6), 0 0 30px hsl(var(--primary) / 0.4)' },
        },
        'float-1': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'float-2': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'float-3': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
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
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        marquee2: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 280ms ease-out forwards',
        'glitch': 'glitch 6s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite both',
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        'pulse-graph': 'pulse-graph 2s ease-in-out infinite',
        'icon-float-1': 'icon-float-1 8s ease-in-out infinite',
        'icon-float-2': 'icon-float-2 10s ease-in-out infinite',
        'icon-float-3': 'icon-float-3 9s ease-in-out infinite',
        'icon-float-4': 'icon-float-4 11s ease-in-out infinite',
        'neon-breath': 'neon-breath 4s ease-in-out infinite',
        'float-1': 'float-1 6s ease-in-out infinite',
        'float-2': 'float-2 7s ease-in-out infinite',
        'float-3': 'float-3 8s ease-in-out infinite',
        'glow-green': 'glow-green 2.5s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'marquee': 'marquee 60s linear infinite',
        'marquee2': 'marquee2 60s linear infinite',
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
