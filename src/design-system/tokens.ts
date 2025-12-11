/**
 * Design System Tokens
 * Premium Apple-inspired design tokens for consistency across the application
 */

export const colors = {
  // Primary palette - Wine red for butcher theme
  primary: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#B22121',
    600: '#8A1E1E',
    700: '#6B1717',
    800: '#4D1010',
    900: '#3D0D0D',
    950: '#2A0909',
  },
  
  // Accent - Meat red for premium butcher feel
  accent: {
    50: '#fff1f1',
    100: '#ffe1e1',
    200: '#ffc7c7',
    300: '#ffa0a0',
    400: '#ff6b6b',
    500: '#B22121',
    600: '#8A1E1E',
    700: '#6B1717',
    800: '#4D1010',
    900: '#3D0D0D',
    950: '#2A0909',
  },
  
  // Neutral - Clean grays for butcher theme
  neutral: {
    50: '#FFFFFF',
    100: '#F3F3F3',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#2E2E2E',
    900: '#222222',
    950: '#1A1A1A',
  },
  
  // Surface colors
  surface: {
    base: 'rgba(0, 0, 0, 0.3)',
    elevated: 'rgba(255, 255, 255, 0.08)',
    glass: 'rgba(255, 255, 255, 0.05)',
    overlay: 'rgba(0, 0, 0, 0.6)',
  },
  
  // Text colors
  text: {
    primary: 'rgba(255, 255, 255, 0.98)',
    secondary: 'rgba(255, 255, 255, 0.75)',
    tertiary: 'rgba(255, 255, 255, 0.55)',
    inverse: 'rgba(0, 0, 0, 0.85)',
  },
} as const;

export const spacing = {
  xs: '0.25rem',    // 4px
  sm: '0.5rem',     // 8px
  md: '1rem',       // 16px
  lg: '1.5rem',     // 24px
  xl: '2rem',       // 32px
  '2xl': '3rem',    // 48px
  '3xl': '4rem',    // 64px
  '4xl': '6rem',    // 96px
  '5xl': '8rem',    // 128px
  '6xl': '12rem',   // 192px
} as const;

export const fontSize = {
  xs: ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.02em' }],       // 12px
  sm: ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0.01em' }],   // 14px
  base: ['1rem', { lineHeight: '1.5rem', letterSpacing: '0' }],           // 16px
  lg: ['1.125rem', { lineHeight: '1.75rem', letterSpacing: '-0.01em' }],  // 18px
  xl: ['1.25rem', { lineHeight: '1.875rem', letterSpacing: '-0.01em' }],  // 20px
  '2xl': ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.02em' }],    // 24px
  '3xl': ['1.875rem', { lineHeight: '2.25rem', letterSpacing: '-0.02em' }], // 30px
  '4xl': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.03em' }],   // 36px
  '5xl': ['3rem', { lineHeight: '1', letterSpacing: '-0.03em' }],           // 48px
  '6xl': ['3.75rem', { lineHeight: '1', letterSpacing: '-0.04em' }],        // 60px
  '7xl': ['4.5rem', { lineHeight: '1', letterSpacing: '-0.04em' }],         // 72px
  '8xl': ['6rem', { lineHeight: '1', letterSpacing: '-0.05em' }],           // 96px
} as const;

export const fontWeight = {
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const borderRadius = {
  none: '0',
  xs: '0.25rem',    // 4px
  sm: '0.5rem',     // 8px
  md: '0.75rem',    // 12px
  lg: '1rem',       // 16px
  xl: '1.25rem',    // 20px
  '2xl': '1.5rem',  // 24px
  '3xl': '2rem',    // 32px
  full: '9999px',
} as const;

export const iconSize = {
  xs: '16px',
  sm: '20px',
  md: '24px',
  lg: '32px',
  xl: '40px',
  '2xl': '48px',
} as const;

export const shadows = {
  xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
  glow: '0 0 20px rgba(234, 179, 8, 0.3)',
  'glow-lg': '0 0 40px rgba(234, 179, 8, 0.4)',
} as const;

export const transitions = {
  fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
  base: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
  slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  slower: '500ms cubic-bezier(0.4, 0, 0.2, 1)',
  spring: '400ms cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  fixed: 1200,
  modal: 1300,
  popover: 1400,
  tooltip: 1500,
} as const;
