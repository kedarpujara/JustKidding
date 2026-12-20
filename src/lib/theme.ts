import { Platform } from 'react-native';

export const colors = {
  // Primary - Deep Indigo (from the EChikitsa logo, option 2: calm, premium, trustworthy)
  primary: {
    50: '#EEF0FF',
    100: '#E0E3FF',
    200: '#C7CCFF',
    300: '#A5ACFC',
    400: '#6D74E8',
    500: '#3B3FBF',
    600: '#262A9E',
    700: '#1B1F7A',
    800: '#161A63',
    900: '#111344',
  },

  // Secondary - Teal (the logo gradient's healing accent)
  secondary: {
    50: '#EFFCFA',
    100: '#D7F7F2',
    200: '#B2EFE7',
    300: '#7FE0D6',
    400: '#3CC9BE',
    500: '#0FB5AE',
    600: '#0A9992',
    700: '#0B7A76',
    800: '#0D615E',
    900: '#0F504D',
  },

  // Accent - Cyan (digital / online-care highlight from the logo signal arcs)
  accent: {
    50: '#ECFEFF',
    100: '#CFFAFE',
    200: '#A5F3FC',
    300: '#67E8F9',
    400: '#22D3EE',
    500: '#06B6D4',
    600: '#0891B2',
    700: '#0E7490',
    800: '#155E75',
    900: '#164E63',
  },

  // Supporting palette - soft clinical blues and teals
  playful: {
    sky: '#7DD3FC',
    mint: '#6EE7C8',
    lavender: '#C7CCFF',
    peach: '#BAE6FD',
    sunshine: '#99F6E4',
    bubble: '#E0E7FF',
    coral: '#3CC9BE',
  },

  // Success - Green
  success: {
    50: '#F0FDF4',
    100: '#DCFCE7',
    200: '#BBF7D0',
    300: '#86EFAC',
    400: '#4ADE80',
    500: '#22C55E',
    600: '#16A34A',
    700: '#15803D',
    800: '#166534',
    900: '#14532D',
  },

  // Error - Red
  error: {
    50: '#FEF2F2',
    100: '#FEE2E2',
    200: '#FECACA',
    300: '#FCA5A5',
    400: '#F87171',
    500: '#EF4444',
    600: '#DC2626',
    700: '#B91C1C',
    800: '#991B1B',
    900: '#7F1D1D',
  },

  // Neutral - Slate
  neutral: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
  },

  // Semantic colors
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  // Background colors - cool, clean clinical tones
  background: {
    primary: '#FFFFFF',
    secondary: '#F4F8FB',
    tertiary: '#E8F1F6',
  },

  // Text colors - deep navy from the logo wordmark
  text: {
    primary: '#141A3A',
    secondary: '#475569',
    tertiary: '#94A3B8',
    inverse: '#FFFFFF',
  },

  // Border colors
  border: {
    light: '#E2E8F0',
    default: '#CBD5E1',
    dark: '#94A3B8',
  },
};


export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
};

export const fontSizes = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
};

export const fontWeights = {
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const lineHeights = {
  tight: 1.25,
  normal: 1.5,
  relaxed: 1.75,
};

// Increased border radius for softer, more playful feel
export const borderRadius = {
  none: 0,
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  '2xl': 28,
  '3xl': 36,
  full: 9999,
};

export const shadows = {
  sm: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
    },
    android: {
      elevation: 2,
    },
  }),
  md: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    android: {
      elevation: 4,
    },
  }),
  lg: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
    },
    android: {
      elevation: 8,
    },
  }),
  // Brand-colored shadow for special elements
  playful: Platform.select({
    ios: {
      shadowColor: '#262A9E',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 12,
    },
    android: {
      elevation: 8,
    },
  }),
};

export const theme = {
  colors,
  spacing,
  fontSizes,
  fontWeights,
  lineHeights,
  borderRadius,
  shadows,
};

export type Theme = typeof theme;
