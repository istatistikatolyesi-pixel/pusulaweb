// Design System - Pusula 2025
// Profesyonel renk paleti ve tasarım tokenleri

export const colors = {
  // Ana Mor Paleti
  primary: {
    50: '#FAF5FF',
    100: '#F3E8FF',
    200: '#E9D5FF',
    300: '#D8B4FE',
    400: '#C084FC',
    500: '#A855F7',
    600: '#9333EA',
    700: '#7C3AED',
    800: '#6D28D9',
    900: '#5B21B6',
  },
  // Vurgu Renkleri
  accent: {
    gold: '#F59E0B',
    goldLight: '#FBBF24',
    goldDark: '#D97706',
  },
  // Nötr Tonlar
  neutral: {
    white: '#FFFFFF',
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },
  // Durum Renkleri
  status: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
} as const;

// Gradient tanımları
export const gradients = {
  primary: 'from-purple-600 via-purple-700 to-purple-800',
  primaryLight: 'from-purple-500 via-purple-600 to-purple-700',
  accent: 'from-amber-400 via-amber-500 to-amber-600',
  glass: 'from-white/15 via-white/10 to-white/5',
  glassDark: 'from-white/10 via-white/5 to-transparent',
} as const;

// Buton stilleri
export const buttonStyles = {
  primary: `
    bg-gradient-to-r from-purple-600 to-purple-700 
    hover:from-purple-500 hover:to-purple-600 
    text-white font-semibold 
    shadow-lg shadow-purple-500/25 
    hover:shadow-xl hover:shadow-purple-500/30 
    transition-all duration-300
  `,
  secondary: `
    bg-white/10 backdrop-blur-xl 
    border border-white/20 
    hover:bg-white/15 hover:border-white/30 
    text-white font-medium 
    transition-all duration-300
  `,
  accent: `
    bg-gradient-to-r from-amber-500 to-amber-600 
    hover:from-amber-400 hover:to-amber-500 
    text-white font-semibold 
    shadow-lg shadow-amber-500/25 
    hover:shadow-xl hover:shadow-amber-500/30 
    transition-all duration-300
  `,
  ghost: `
    bg-transparent 
    hover:bg-white/10 
    text-white/80 hover:text-white 
    font-medium 
    transition-all duration-300
  `,
} as const;

// Kart stilleri
export const cardStyles = {
  glass: `
    backdrop-blur-2xl 
    bg-gradient-to-br from-white/15 via-white/10 to-white/5 
    border border-white/20 
    shadow-xl shadow-black/10
  `,
  glassDark: `
    backdrop-blur-xl 
    bg-white/10 
    border border-white/20
  `,
  solid: `
    bg-white 
    shadow-xl shadow-black/5 
    border border-neutral-200/50
  `,
} as const;

// Spacing tokens
export const spacing = {
  section: 'py-12 md:py-20',
  container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  card: 'p-6 md:p-8',
  cardSmall: 'p-4 md:p-6',
} as const;

// Border radius
export const radius = {
  sm: 'rounded-lg',
  md: 'rounded-xl',
  lg: 'rounded-2xl',
  xl: 'rounded-3xl',
  full: 'rounded-full',
} as const;

// Typography
export const typography = {
  hero: 'text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight',
  h1: 'text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight',
  h2: 'text-2xl md:text-3xl font-bold',
  h3: 'text-xl md:text-2xl font-semibold',
  h4: 'text-lg md:text-xl font-semibold',
  body: 'text-base md:text-lg',
  bodySmall: 'text-sm md:text-base',
  caption: 'text-xs md:text-sm',
} as const;

// Animasyon süreleri
export const animation = {
  fast: 150,
  normal: 300,
  slow: 500,
  verySlow: 1000,
} as const;
