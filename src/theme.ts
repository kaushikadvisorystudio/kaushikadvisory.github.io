/**
 * Design System & Theme for Kaushik Advisory Studio
 * Premium SaaS UI with glassmorphism, neon green accents
 */

export const theme = {
  colors: {
    // Primary brand colors
    primary: '#00ffae', // Neon green
    primaryDark: '#00d98e',
    
    // Dark mode palette
    background: '#0a0e27',
    surface: '#111a3a',
    surfaceLight: '#1a2545',
    
    // Text colors
    text: '#f0f4ff',
    textSecondary: '#b4bcd4',
    textMuted: '#7a8599',
    
    // Status colors
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
    
    // Gradients
    gradientHero: 'linear-gradient(135deg, #0a0e27 0%, #1a2545 100%)',
    gradientGlass: 'rgba(21, 31, 70, 0.5)',
    gradientAccent: 'linear-gradient(135deg, #00ffae 0%, #00d98e 100%)',
  },
  
  // Spacing (8px grid system)
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px',
    '4xl': '96px',
  },
  
  // Typography
  typography: {
    fontFamily: {
      heading: "'Oswald', sans-serif",
      body: "'Source Sans 3', sans-serif",
    },
    fontSize: {
      xs: '12px',
      sm: '14px',
      base: '16px',
      lg: '18px',
      xl: '20px',
      '2xl': '24px',
      '3xl': '32px',
      '4xl': '48px',
      '5xl': '64px',
    },
    fontWeight: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  
  // Border radius
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    '2xl': '20px',
    full: '9999px',
  },
  
  // Shadows (with glow effect)
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    glow: '0 0 20px rgba(0, 255, 174, 0.3)',
    glowSm: '0 0 10px rgba(0, 255, 174, 0.2)',
    glowLg: '0 0 40px rgba(0, 255, 174, 0.4)',
    glowDark: '0 0 30px rgba(0, 255, 174, 0.15)',
  },
  
  // Transitions
  transitions: {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    base: '250ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '350ms cubic-bezier(0.4, 0, 0.2, 1)',
    slowest: '500ms cubic-bezier(0.4, 0, 0.2, 1)',
  },
  
  // Breakpoints
  breakpoints: {
    xs: '320px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
};

export type Theme = typeof theme;
