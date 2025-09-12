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
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        orbitron: ['var(--font-orbitron)', 'sans-serif'],
        audiowide: ['var(--font-audiowide)', 'sans-serif'],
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
      },
      animation: {
        'fade-in-up': 'fade-in-up 280ms ease-out forwards',
        'glitch': 'glitch 6s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite both',
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require('tailwindcss-animate'), require('tailwind-scrollbar-hide')],
};
export default config;
