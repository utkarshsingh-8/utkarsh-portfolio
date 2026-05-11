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
                brand: {
                    50:  '#f3f1ff',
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
            },
            backgroundImage: {
                'brand-gradient': 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                'brand-gradient-soft': 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(99,102,241,0.15) 100%)',
                'brand-radial': 'radial-gradient(circle at 30% 30%, rgba(139,92,246,0.4), transparent 70%)',
            },
            boxShadow: {
                'brand-glow': '0 0 40px rgba(139,92,246,0.35)',
                'brand-glow-sm': '0 0 20px rgba(139,92,246,0.25)',
            },
        },
    },
    plugins: [],
}
