import { defineTokens } from '@pandacss/dev'

import { colors } from './colors'

export const tokens = defineTokens({
  fonts: {
    terminal: { value: 'var(--font-sevastopol), monospace' },
    mono: { value: 'var(--font-sevastopol), monospace' },
    sans: { value: 'var(--font-sevastopol), monospace' },
  },

  fontSizes: {
    xs: { value: '0.625rem' },    // 10px
    sm: { value: '0.75rem' },     // 12px
    base: { value: '0.875rem' },  // 14px
    md: { value: '1rem' },        // 16px
    lg: { value: '1.125rem' },    // 18px
    xl: { value: '1.25rem' },     // 20px
    '2xl': { value: '1.5rem' },   // 24px
    '3xl': { value: '2rem' },     // 32px
    '4xl': { value: '2.5rem' },   // 40px
    '5xl': { value: '3rem' },     // 48px
  },

  lineHeights: {
    tight: { value: '1.1' },
    normal: { value: '1.4' },
    relaxed: { value: '1.6' },
  },

  letterSpacings: {
    tight: { value: '-0.02em' },
    normal: { value: '0' },
    wide: { value: '0.05em' },
    wider: { value: '0.1em' },
  },

  spacing: {
    px: { value: '1px' },
    0: { value: '0' },
    1: { value: '0.25rem' },
    2: { value: '0.5rem' },
    3: { value: '0.75rem' },
    4: { value: '1rem' },
    5: { value: '1.25rem' },
    6: { value: '1.5rem' },
    8: { value: '2rem' },
    10: { value: '2.5rem' },
    12: { value: '3rem' },
    16: { value: '4rem' },
    20: { value: '5rem' },
    24: { value: '6rem' },
  },

  radii: {
    none: { value: '0' },
    sm: { value: '2px' },
    md: { value: '4px' },
    lg: { value: '8px' },
  },

  borders: {
    terminal: { value: '2px solid' },
    terminalThin: { value: '1px solid' },
  },

  durations: {
    fast: { value: '100ms' },
    normal: { value: '200ms' },
    slow: { value: '400ms' },
    slower: { value: '800ms' },
  },

  easings: {
    default: { value: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    linear: { value: 'linear' },
    step: { value: 'steps(2, end)' },
  },

  colors,
})
