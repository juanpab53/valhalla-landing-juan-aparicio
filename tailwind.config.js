/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./index.html'],
    theme: {
        extend: {
            colors: {
                bg: '#0D121C',
                surface: '#1C2333',
                footer: '#1E293B',
                accent: '#D6F98A',
                muted: '#8A93A6',
                onAccent: '#0D121C',
                error: '#FF6B6B',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif']
            },
            borderRadius: {
                card: '24px',
                pill: '999px',
            },
        },
    },
    plugins: [],
};