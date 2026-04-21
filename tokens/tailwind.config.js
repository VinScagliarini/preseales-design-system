/* ============================================================
   Logotel Presales Design System — Tailwind CSS 3.x config
   Extend your tailwind.config.js `theme.extend` with this block,
   or use the whole object as a preset.
   ============================================================ */

module.exports = {
  theme: {
    extend: {
      colors: {
        // Accent (acid / neon palette)
        neon: {
          DEFAULT: '#2CFDAB',
          green:   '#2CFDAB',
          alt:     '#3CFC99',
          bright:  '#02FF8F',
          line:    '#02FEA8',
        },
        cyan:    { DEFAULT: '#3AE8E3' },
        magenta: { DEFAULT: '#FF21FF' },
        pink:    { DEFAULT: '#FD2F8B' },
        gold:    { DEFAULT: '#FFC000' },
        blue:    { DEFAULT: '#02BFFD' },
        yellow:  { DEFAULT: '#F7C845' },

        // Neutrals
        ink: {
          DEFAULT: '#242424',   // surface-dark
          pure:    '#00000F',
          navy:    '#032341',
        },

        // Semantic
        bg:   { dark: '#00000F', light: '#FFFFFF', surface: '#242424' },
        fg:   { onDark: '#FFFFFF', onLight: '#242424' },
        accent: '#2CFDAB',
      },

      fontFamily: {
        sans:  ['Sora', 'system-ui', '-apple-system', 'sans-serif'],
        body:  ['Sora', 'system-ui', 'sans-serif'],
        brand: ['LOGOTYPE', 'Sora', 'sans-serif'],
      },

      fontSize: {
        // Matched to PPT pt scale (converted to rem @16px base = 12px = 0.75rem)
        'micro':    ['0.583rem',  { lineHeight: '1.4' }],  //  7pt
        'caption':  ['0.667rem',  { lineHeight: '1.45'}],  //  8pt
        'overline': ['0.750rem',  { lineHeight: '1.4',  letterSpacing: '0.08em' }], // 9pt
        'xs':       ['0.833rem',  { lineHeight: '1.45'}],  // 10pt
        'sm':       ['1.000rem',  { lineHeight: '1.45'}],  // 12pt
        'base':     ['1.167rem',  { lineHeight: '1.45'}],  // 14pt (default body)
        'lg':       ['1.333rem',  { lineHeight: '1.30'}],  // 16pt
        'xl':       ['1.667rem',  { lineHeight: '1.25'}],  // 20pt
        '2xl':      ['2.000rem',  { lineHeight: '1.20'}],  // 24pt
        '3xl':      ['2.833rem',  { lineHeight: '1.10'}],  // 34pt
        '4xl':      ['3.000rem',  { lineHeight: '1.10'}],  // 36pt
        'display':  ['3.333rem',  { lineHeight: '1.10'}],  // 40pt
        'hero':     ['5.833rem',  { lineHeight: '1.00'}],  // 70pt
      },

      spacing: {
        // Canvas-derived spacing (mm → rem @96dpi)
        'xs':  '0.472rem',  //  5mm
        'sm':  '0.944rem',  // 10mm
        'md':  '1.417rem',  // 15mm
        'lg':  '2.362rem',  // 25mm
        'xl':  '4.724rem',  // 50mm
      },

      letterSpacing: {
        'wide':  '0.02em',
        'ultra': '0.08em',
      },

      // Canvas aspect 16:9 helper
      aspectRatio: {
        'slide': '16 / 9',
      },
    },
  },
};
