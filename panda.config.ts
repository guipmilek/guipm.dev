import { defineConfig } from '@pandacss/dev'

import { globalCss } from './theme/globalCss'
import { keyframes } from './theme/keyframes'
import { semanticTokens } from './theme/semanticTokens'
import { textStyles } from './theme/textStyles'
import { tokens } from './theme/tokens'

export default defineConfig({
  // Whether to use css reset
  preflight: true,

  // Where to look for your css declarations
  include: ['./**/*.{js,jsx,ts,tsx}', '!./node_modules/**', '!./styled-system/**', '!./.next/**', '!./src/**'],

  // Useful for theme customization
  theme: {
    extend: {
      tokens,
      semanticTokens,
      textStyles,
      keyframes,
    },
  },

  // The output directory for your css system
  outdir: 'styled-system',

  // The JSX framework to use
  jsxFramework: 'react',

  globalCss,

  // Custom utilities
  utilities: {
    extend: {
      // CRT glow effect
      terminalGlow: {
        className: 'terminal-glow',
        values: { type: 'boolean' },
        transform(value) {
          if (!value) return {}
          return {
            textShadow: '0 0 8px rgba(10, 254, 96, 0.8)',
          }
        },
      },
      // Box glow effect
      boxGlow: {
        className: 'box-glow',
        values: { type: 'boolean' },
        transform(value) {
          if (!value) return {}
          return {
            boxShadow: '0 0 10px rgba(10, 254, 96, 0.3), 0 0 20px rgba(10, 254, 96, 0.2), inset 0 0 10px rgba(10, 254, 96, 0.1)',
          }
        },
      },
    },
  },

  gitignore: true,
  minify: true,
  hash: true,
})
