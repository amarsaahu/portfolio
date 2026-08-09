import type { Config } from 'tailwindcss';

const withVar = (name: string) => `rgb(var(${name}) / <alpha-value>)`;

const config: Config = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './lib/**/*.{js,ts,jsx,tsx,mdx}'
    ],
    theme: {
        extend: {
            colors: {
                background: withVar('--color-background'),
                surface: withVar('--color-surface'),
                'surface-alt': withVar('--color-surface-alt'),
                border: withVar('--color-border'),
                'border-strong': withVar('--color-border-strong'),
                accent: {
                    DEFAULT: withVar('--color-accent'),
                    hover: withVar('--color-accent-hover'),
                    soft: withVar('--color-accent-soft'),
                    faint: withVar('--color-accent-faint'),
                    fg: withVar('--color-accent-fg')
                },
                text: {
                    primary: withVar('--color-text-primary'),
                    secondary: withVar('--color-text-secondary'),
                    muted: withVar('--color-text-muted')
                }
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
                mono: ['var(--font-jetbrains)', 'monospace']
            },
            keyframes: {
                'fade-in-up': {
                    '0%': { opacity: '0', transform: 'translateY(12px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                }
            },
            animation: {
                'fade-in-up': 'fade-in-up 0.5s ease-out forwards'
            }
        }
    },
    plugins: []
};

export default config;
