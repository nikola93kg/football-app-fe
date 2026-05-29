/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pitch: {
          50:  '#eef6ff',
          100: '#dbeafe',
          900: '#0C1220',  // main bg
          800: '#141E2E',  // card bg
          700: '#1B2640',  // elevated card
          600: '#243355',  // hover surface
          500: '#2A3F6F',  // border active
          line: '#1E2D45', // border color → use border-pitch-line
        },
        green: {
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          neon: '#00C853',
        },
        gold: {
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
        },
        live: '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'pitch-gradient': 'linear-gradient(135deg, #0C1220 0%, #141E2E 100%)',
        'card-gradient': 'linear-gradient(135deg, #141E2E 0%, #1B2640 100%)',
        'green-glow': 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
        'gold-glow': 'linear-gradient(135deg, #D97706 0%, #F59E0B 100%)',
        'live-glow': 'linear-gradient(135deg, #DC2626 0%, #EF4444 100%)',
      },
      boxShadow: {
        card: '0 4px 24px rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.04) inset',
        'card-hover': '0 8px 32px rgba(0,0,0,0.5)',
        'green-glow': '0 0 20px rgba(16,185,129,0.3)',
        'gold-glow': '0 0 20px rgba(245,158,11,0.3)',
        'live-glow': '0 0 12px rgba(239,68,68,0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite',
        'fade-in': 'fadeIn 0.25s ease-out',
        shimmer: 'shimmer 1.5s infinite',
        'float-1': 'float1 6s ease-in-out infinite',
        'float-2': 'float2 8s ease-in-out infinite',
        'float-3': 'float3 7s ease-in-out infinite',
        'pitch-scan': 'pitchScan 3s ease-in-out infinite',
        'score-pop': 'scorePop 0.4s cubic-bezier(0.34,1.56,0.64,1)',
        'slide-up': 'slideUp 0.35s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float1: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(180deg)' },
        },
        float2: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-20px) rotate(120deg)' },
          '66%': { transform: 'translateY(-8px) rotate(240deg)' },
        },
        float3: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg) scale(1)' },
          '50%': { transform: 'translateY(-18px) rotate(270deg) scale(1.1)' },
        },
        pitchScan: {
          '0%, 100%': { opacity: '0', transform: 'translateX(-100%)' },
          '50%': { opacity: '1' },
          '100%': { opacity: '0', transform: 'translateX(100%)' },
        },
        scorePop: {
          '0%': { transform: 'scale(0.6)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

