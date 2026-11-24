module.exports = {
  darkMode: 'class', // Required for dark variant
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
  ],

  theme: {
    extend: {
      // Montserrat only. The CSS variable is defined by next/font in _app.tsx;
      // weights map to the type roles documented in styles/globals.css:
      //   800 Extra Bold -> primary headers
      //   500 Medium     -> subheaders, and titles (all caps)
      //   400 Regular    -> body
      fontFamily: {
        sans: ['var(--font-montserrat)', 'Helvetica', 'Arial', 'sans-serif'],
        header: ['var(--font-montserrat)', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        // --- legacy tokens ---
        navheaderstart: '#112233',
        navheadermid: '#334455',
        navheaderend: '#112233',
        nmtblue: '#0c2753',
        nmtred: '#78291c',
        monochrome1: '#6275ab',
        monochrome2: '#bcceff',
        switch1: '#daf7f4',
        switch2: '#2d928d',
        // Accessibility variant of switch2 for TEXT on light surfaces.
        // #2d928d is 3.26:1 on White Sands and fails WCAG AA for body text;
        // #247571 is 4.73:1 on White Sands and 5.44:1 on pure white.
        // Keep switch2 for non-text brand accents (borders, rules, icons) and
        // for text sitting on the dark scrims, where it still reads.
        'switch2-dark': '#247571',

        // --- brand palette (Dory, 2026-10-15) ---
        // Any utility works: bg-techieBlue, text-whiteSands, border-quantumBlue,
        // ring-electricGreen, and opacity modifiers like bg-oreBlue/60.
        // NOTE: techieBlue, oreBlue and the legacy nmtblue are three distinct dark
        // navies on purpose — they are part of the style guide, used intentionally.
        // Do not consolidate them.
        techieBlue: '#182952', //  Techie Blue
        whiteSands: '#efefef', //  White Sands
        oreBlue: '#0b1535', //  Ore Blue
        cloudCircuit: '#d8e2e7', //  Cloud Circuit
        graphiteSky: '#767f8c', //  Graphite Sky
        quantumBlue: '#0064ff', //  Quantum Blue
        electricGreen: '#c3ea24', //  Electric Green
      },

      animation: {
        'wave-1': 'moveWave 24s linear infinite',
        'wave-2': 'moveWave 29s linear infinite',
        'wave-3': 'moveWave 33s linear infinite',
        'wave-4': 'moveWave 37s linear infinite',
        // Directional page transition (see lib/pageSlide.ts). The outgoing
        // page drifts right and dims; the incoming one arrives from the left
        // already part-lit, so the two halves meet at 0.25 opacity instead of
        // fading to nothing and flashing an empty band between routes.
        'slide-out-right': 'slideOutRight 150ms cubic-bezier(0.4, 0, 1, 1) both',
        'slide-in-left': 'slideInLeft 200ms cubic-bezier(0, 0, 0.2, 1) both',
      },
      keyframes: {
        moveWave: {
          '0%': { transform: 'translateX(-140%)' },
          '100%': { transform: 'translateX(240%)' },
        },
        slideOutRight: {
          '0%': { transform: 'translateX(0)', opacity: '1' },
          '100%': { transform: 'translateX(8%)', opacity: '0.25' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-5%)', opacity: '0.25' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
    },
    variants: {
      extend: {
        textColor: ['hover', 'dark', 'dark-hover', 'focus', 'dark-focus'],
        backgroundColor: ['hover', 'dark', 'dark-hover', 'focus', 'dark-focus'],
      },
    },
    plugins: [],
  },
};
