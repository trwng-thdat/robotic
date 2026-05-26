/**
 * Color system matching the logo branding (ROBOUS 2026).
 * These colors can be imported and used directly in inline styles, charts, or other programmatic styles.
 */
export const colors = {
  logoBlue: {
    hex: '#0344dc',
    rgb: 'rgb(3, 68, 220)',
    oklch: 'oklch(0.47 0.24 263.19)',
  },
  logoRed: {
    hex: '#ff1700',
    rgb: 'rgb(255, 23, 0)',
    oklch: 'oklch(0.63 0.25 30.1)',
  },
  white: {
    hex: '#ffffff',
    rgb: 'rgb(255, 255, 255)',
    oklch: 'oklch(1 0 0)',
  },
  // Semantic mappings mapping the Tailwind theme variables
  theme: {
    primary: '#0344dc', // Logo Blue
    secondary: '#ff1700', // Logo Red
    background: '#ffffff', // Logo White
    foreground: '#1c1c1c', // Dark gray/black text
  }
} as const;

export type ColorsType = typeof colors;
