import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Linear-inspired dark theme
        bg: '#0a0a0f',
        surface: '#13131a',
        'surface-alt': '#1a1a24',
        border: '#2a2a38',
        'border-subtle': '#1e1e2a',
        text: '#e8e8ee',
        'text-secondary': '#8888a0',
        'text-muted': '#55556a',
        accent: '#6366f1',
        'accent-dim': 'rgba(99,102,241,0.15)',
        'accent-glow': 'rgba(99,102,241,0.08)',
        green: '#34d399',
        'green-dim': 'rgba(52,211,153,0.12)',
        amber: '#fbbf24',
        'amber-dim': 'rgba(251,191,36,0.12)',
        rose: '#fb7185',
        'rose-dim': 'rgba(251,113,133,0.12)',
        cyan: '#22d3ee',
        'cyan-dim': 'rgba(34,211,238,0.12)',
        violet: '#a78bfa',
        'violet-dim': 'rgba(167,139,250,0.12)',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['SF Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        'title': ['2.6rem', { lineHeight: '1.15', letterSpacing: '-0.03em', fontWeight: '700' }],
        'section': ['1.15rem', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '600' }],
        'card-title': ['0.88rem', { lineHeight: '1.3', fontWeight: '600' }],
        'body': ['0.82rem', { lineHeight: '1.65' }],
        'label': ['0.68rem', { lineHeight: '1.4', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: '600' }],
      },
      borderRadius: {
        'card': '12px',
        'button': '8px',
        'input': '8px',
        'tag': '20px',
      },
      spacing: {
        'section': '56px',
        'card': '24px',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
