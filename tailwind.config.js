/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './404.html', './contact/index.html', './websites-starting-at-750/index.html', './website-redesign/index.html', './website-care/index.html', './custom-web-apps/index.html', './portfolio/index.html', './pricing/index.html', './privacy/index.html', './terms/index.html', './case-studies/index.html', './case-studies/j15-tennis-academy/index.html', './case-studies/mondi-outdoor-services/index.html', './case-studies/there-is-hope-ministries/index.html', './case-studies/odell-cleveland/index.html', './case-studies/florida-tennis-family/index.html', './case-studies/realistic-impressions/index.html'],
  theme: {
    extend: {
      colors: {
        navy: '#0D1B2E', navy2: '#0A1524', card: '#101F35', card2: '#152A45',
        ink: '#F4F7FB', dim: '#C4D1E2', dim2: '#7E8DA0',
        accent: '#E8E2D4', accenthi: '#F3EEE3',
        brgreen: '#3DAE7A', brred: '#E0796B',
        line: 'rgba(196,209,226,.10)',
      },
      fontFamily: { serif: ['"Playfair Display"', 'serif'], sans: ['Inter', 'system-ui', 'sans-serif'] },
    },
  },
}
