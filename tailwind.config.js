/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // === Sleeper Vendor design system ===
        primary:       '#21808d',
        primaryHover:  '#134252',
        ritesGreen:    '#21808d',
        ritesDark:     '#0d3b3f',

        // === Legacy aliases — kept for backward compatibility ===
        pink:          '#21808d',     // was #FF5580 — now maps to teal primary
        pinkHover:     '#134252',     // was #ff5580e6
        darkBlue:      '#21808d',     // was #193d3d — now primary teal
        darkBlueHover: '#134252',     // was #327979
        offWhite:      '#f8fafc',     // was #F5F7F8 — neutral-50
        black:         '#13343b',     // was #1b1b1b — RITES dark
      },
      fontFamily: {
        sans:      ["'Inter'", '-apple-system', 'system-ui', 'sans-serif'],
        primary:   ["'Inter'", '-apple-system', 'system-ui', 'sans-serif'],
        secondary: ["'Outfit'", 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '8px',
        lg:      '12px',
      },
      boxShadow: {
        sm: '0 1px 3px rgba(0,0,0,0.08)',
        md: '0 4px 12px rgba(0,0,0,0.10)',
        lg: '0 20px 40px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
}
