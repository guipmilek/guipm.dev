import { defineTextStyles } from '@pandacss/dev'

export const textStyles = defineTextStyles({
  // Terminal heading styles
  terminalH1: {
    value: {
      fontFamily: 'terminal',
      fontSize: '2rem',
      lineHeight: '1.2',
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
    },
  },

  terminalH2: {
    value: {
      fontFamily: 'terminal',
      fontSize: '1.5rem',
      lineHeight: '1.3',
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
    },
  },

  terminalH3: {
    value: {
      fontFamily: 'terminal',
      fontSize: '1.25rem',
      lineHeight: '1.4',
      letterSpacing: '0.03em',
      textTransform: 'uppercase',
    },
  },

  // Body text styles
  terminalBody: {
    value: {
      fontFamily: 'terminal',
      fontSize: '1rem',
      lineHeight: '1.5',
      letterSpacing: '0.02em',
    },
  },

  terminalBodySm: {
    value: {
      fontFamily: 'terminal',
      fontSize: '0.875rem',
      lineHeight: '1.5',
      letterSpacing: '0.02em',
    },
  },

  // Label/button styles
  terminalLabel: {
    value: {
      fontFamily: 'terminal',
      fontSize: '0.875rem',
      lineHeight: '1.2',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
    },
  },

  terminalLabelSm: {
    value: {
      fontFamily: 'terminal',
      fontSize: '0.75rem',
      lineHeight: '1.2',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
    },
  },

  // Command line style
  terminalCommand: {
    value: {
      fontFamily: 'terminal',
      fontSize: '0.875rem',
      lineHeight: '1.6',
      letterSpacing: '0.02em',
    },
  },

  // Status/info text
  terminalStatus: {
    value: {
      fontFamily: 'terminal',
      fontSize: '0.75rem',
      lineHeight: '1.4',
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
    },
  },

  // Large display text (like logo)
  terminalDisplay: {
    value: {
      fontFamily: 'terminal',
      fontSize: '3rem',
      lineHeight: '1.1',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
    },
  },
})
