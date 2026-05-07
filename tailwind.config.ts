import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1240px'
      }
    },
    extend: {
      fontFamily: {
        'sans': ['Inter', 'Inter Fallback', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Raycast Surface Ladder
        canvas: '#07080a',
        'surface': '#0d0d0d',
        'surface-elevated': '#101111',
        'surface-card': '#121212',
        'button-fg': '#18191a',

        // Hairline borders
        hairline: '#242728',
        'hairline-soft': 'rgba(255,255,255,0.08)',
        'hairline-strong': 'rgba(255,255,255,0.16)',

        // Primary — white CTA pill
        primary: {
          DEFAULT: '#ffffff',
          pressed: '#e8e8e8',
          foreground: '#000000',
        },

        // Text on dark canvas
        ink: '#f4f4f6',
        body: '#cdcdcd',
        charcoal: '#d3d3d4',
        mute: '#9c9c9d',
        ash: '#6a6b6c',
        stone: '#434345',
        'on-dark': '#ffffff',
        'on-dark-mute': 'rgba(255,255,255,0.72)',

        // Accent — reserved for illustrations
        'accent-blue': '#57c1ff',
        'accent-blue-soft': 'rgba(87,193,255,0.15)',
        'accent-red': '#ff6161',
        'accent-red-soft': 'rgba(255,97,97,0.15)',
        'accent-green': '#59d499',
        'accent-green-soft': 'rgba(89,212,153,0.15)',
        'accent-yellow': '#ffc533',
        'accent-yellow-soft': 'rgba(255,197,51,0.15)',
        'hero-stripe-start': '#ff5757',
        'hero-stripe-end': '#a1131a',
        'key-bg-start': '#121212',
        'key-bg-end': '#0d0d0d',

        // shadcn/ui compat
        border: '#242728',
        input: '#101111',
        ring: '#ffffff',
        background: '#07080a',
        foreground: '#f4f4f6',
        destructive: {
          DEFAULT: '#ff6161',
          foreground: '#ffffff',
        },
        muted: {
          DEFAULT: '#0d0d0d',
          foreground: '#9c9c9d',
        },
        accent: {
          DEFAULT: '#0d0d0d',
          foreground: '#ffffff',
        },
        popover: {
          DEFAULT: '#0d0d0d',
          foreground: '#f4f4f6',
        },
        card: {
          DEFAULT: '#0d0d0d',
          foreground: '#f4f4f6',
        },
        secondary: {
          DEFAULT: '#101111',
          foreground: '#ffffff',
        },
      },
      borderRadius: {
        none: '0px',
        xs: '4px',
        sm: '6px',
        md: '8px',
        lg: '10px',
        xl: '16px',
        '2xl': '16px',
        '3xl': '16px',
        full: '9999px',
      },
      spacing: {
        xxs: '2px',
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        xxl: '32px',
        section: '96px',
      },
      boxShadow: {
        none: 'none',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' }
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' }
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.5s ease-out forwards',
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
