import { defineGlobalStyles } from '@pandacss/dev'

export const globalCss = defineGlobalStyles({
  // Reset and base styles
  '*, *::before, *::after': {
    boxSizing: 'border-box',
    margin: 0,
    padding: 0,
  },

  html: {
    color: 'text',
    fontFamily: 'terminal',
    fontSize: '16px',
    lineHeight: '1.5',
    backgroundColor: 'background',
    scrollBehavior: 'smooth',
    
    // CRT screen curvature effect
    '&::before': {
      content: '""',
      position: 'fixed',
      inset: 0,
      pointerEvents: 'none',
      zIndex: 9998,
      background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.3) 100%)',
    },
  },

  body: {
    position: 'relative',
    minHeight: '100vh',
    backgroundColor: 'background',
    overflow: 'hidden',
    
    // CRT flicker effect
    animation: 'flicker 0.15s infinite',
  },

  // Main app container
  '#__next, #root, main': {
    minHeight: '100vh',
  },

  // Selection styling
  '::selection': {
    backgroundColor: 'primary',
    color: 'background',
  },

  // Scrollbar styling
  '::-webkit-scrollbar': {
    width: '8px',
    height: '8px',
  },

  '::-webkit-scrollbar-track': {
    backgroundColor: 'backgroundSecondary',
  },

  '::-webkit-scrollbar-thumb': {
    backgroundColor: 'borderDefault',
    border: '2px solid transparent',
    
    '&:hover': {
      backgroundColor: 'primary',
    },
  },

  // Links
  a: {
    color: 'primary',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
    
    '&:hover': {
      textShadow: '0 0 8px token(colors.terminal.green)',
    },
  },

  // Focus styles
  ':focus-visible': {
    outline: '2px solid token(colors.terminal.green)',
    outlineOffset: '2px',
  },

  // Button reset
  button: {
    fontFamily: 'terminal',
    cursor: 'pointer',
    border: 'none',
    background: 'none',
  },

  // Code/pre
  'code, pre': {
    fontFamily: 'terminal',
  },

  // Disable text selection on UI elements
  '.no-select': {
    userSelect: 'none',
  },
})
