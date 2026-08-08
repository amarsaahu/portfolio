import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './lib/**/*.{js,ts,jsx,tsx,mdx}'
    ],
    theme: {
        extend: {
            colors: {
                background: '#0a0a0f',
                surface: '#12121a',
                border: '#1f1f2e',
                accent: {
                    DEFAULT: '#64ffda',
                    muted: '#4dd6b8'
                },
                text: {
                    primary: '#e6f1ff',
                    secondary: '#8892b0',
                    muted: '#495670'
                }
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
                mono: ['var(--font-jetbrains)', 'monospace']
            },
            keyframes: {
                'fade-in-up': {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                'gradient-shift': {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' }
                }
            },
            animation: {
                'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
                'gradient': 'gradient-shift 8s ease infinite'
            },
            backgroundImage: {
                'radial-fade': 'radial-gradient(circle at top, rgba(100, 255, 218, 0.08), transparent 50%)'
            }
        }
    },
    plugins: []
};

export default config;
