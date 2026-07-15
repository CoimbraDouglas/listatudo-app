/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Tokens semânticos (definidos em index.css, claro+escuro)
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-2': 'var(--surface-2)',
        fg: 'var(--fg)',
        muted: 'var(--muted-fg)',
        subtle: 'var(--subtle-fg)',
        line: 'var(--border)',
        'line-strong': 'var(--border-strong)',
        press: 'var(--press)',
        primary: {
          DEFAULT: 'var(--primary)',
          btn: 'var(--primary-btn)',
          soft: 'var(--primary-soft)',
          fg: 'var(--on-primary)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          soft: 'var(--accent-soft)',
          fg: 'var(--on-accent)',
        },
        success: {
          DEFAULT: 'var(--success)',
          soft: 'var(--success-soft)',
        },
        danger: {
          DEFAULT: 'var(--danger)',
          soft: 'var(--danger-soft)',
        },
        ring: 'var(--ring)',

        // Cores características por tipo de lista (superfícies coloridas, sempre com texto branco)
        moveis: '#6366F1',
        eletro: '#06B6D4',
        utensilios: '#EC4899',
        mercado: '#22C55E',
        sacolao: '#F97316',
        livre: '#8B5CF6',
      },
      fontFamily: {
        // Corpo: Nunito Sans; títulos herdam Rubik via @layer base em index.css
        sans: [
          'Nunito Sans Variable',
          'Nunito Sans',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        heading: ['Rubik Variable', 'Rubik', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      keyframes: {
        pop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.25)' },
          '100%': { transform: 'scale(1)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        pop: 'pop 0.3s ease-in-out',
        'slide-up': 'slide-up 0.25s ease-out',
      },
    },
  },
  plugins: [],
};
