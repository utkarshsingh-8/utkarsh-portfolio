/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    content: [
        './index.html',
        './src/**/*.{js,jsx}'
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
            },

            colors: {
                // Raw brand ramp - use the semantic tokens below wherever possible.
                brand: {
                    50: '#f3f1ff',
                    100: '#ebe5ff',
                    200: '#d9ceff',
                    300: '#bda7ff',
                    400: '#9b78ff',
                    500: '#8b5cf6',
                    600: '#6366f1',
                    700: '#5046e6',
                    800: '#4338ca',
                    900: '#312e81',
                },

                // Semantic tokens - resolve to CSS vars, so they flip with the theme.
                canvas: 'rgb(var(--canvas) / <alpha-value>)',
                sunken: 'rgb(var(--canvas-sunken) / <alpha-value>)',
                surface: {
                    DEFAULT: 'rgb(var(--surface) / <alpha-value>)',
                    raised: 'rgb(var(--surface-raised) / <alpha-value>)',
                },
                hairline: 'rgb(var(--hairline) / <alpha-value>)',
                ink: {
                    DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
                    muted: 'rgb(var(--ink-muted) / <alpha-value>)',
                    subtle: 'rgb(var(--ink-subtle) / <alpha-value>)',
                },
                accent: {
                    DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
                    soft: 'rgb(var(--accent-soft) / <alpha-value>)',
                    tint: 'rgb(var(--accent-tint) / <alpha-value>)',
                },
            },

            fontSize: {
                eyebrow: ['0.6875rem', { lineHeight: '1', letterSpacing: '0.16em' }],
                display: ['clamp(2.5rem, 6.4vw, 4.5rem)', { lineHeight: '1.03', letterSpacing: '-0.035em' }],
                'title-xl': ['clamp(1.875rem, 4vw, 3rem)', { lineHeight: '1.08', letterSpacing: '-0.028em' }],
                title: ['clamp(1.5rem, 2.8vw, 2.125rem)', { lineHeight: '1.15', letterSpacing: '-0.022em' }],
                'title-sm': ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.25', letterSpacing: '-0.015em' }],
                lede: ['clamp(1.0625rem, 1.4vw, 1.1875rem)', { lineHeight: '1.65' }],
            },

            backgroundImage: {
                'brand-gradient': 'linear-gradient(120deg, #8b5cf6 0%, #6366f1 100%)',
                'brand-gradient-soft': 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(99,102,241,0.15) 100%)',
                'brand-radial': 'radial-gradient(circle at 30% 30%, rgba(139,92,246,0.4), transparent 70%)',
                'sheen': 'linear-gradient(100deg, transparent 20%, rgba(255,255,255,0.16) 50%, transparent 80%)',
            },

            boxShadow: {
                card: 'var(--shadow-card)',
                'card-hover': 'var(--shadow-card-hover)',
                float: 'var(--shadow-float)',
                glow: 'var(--shadow-glow)',
                // Legacy aliases kept so existing markup keeps compiling.
                'brand-glow': 'var(--shadow-glow)',
                'brand-glow-sm': 'var(--shadow-glow)',
            },

            borderRadius: {
                '4xl': '2rem',
            },

            maxWidth: {
                prose: '68ch',
            },

            transitionTimingFunction: {
                out: 'cubic-bezier(0.16, 1, 0.3, 1)',
            },
        },
    },
    plugins: [],
}
