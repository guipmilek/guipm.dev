import { defineKeyframes } from '@pandacss/dev'

export const keyframes = defineKeyframes({
  // CRT flicker effect
  flicker: {
    '0%': { opacity: '0.97' },
    '5%': { opacity: '1' },
    '10%': { opacity: '0.98' },
    '15%': { opacity: '1' },
    '20%': { opacity: '0.96' },
    '25%': { opacity: '1' },
    '30%': { opacity: '0.99' },
    '35%': { opacity: '1' },
    '40%': { opacity: '0.97' },
    '45%': { opacity: '1' },
    '50%': { opacity: '0.98' },
    '55%': { opacity: '1' },
    '60%': { opacity: '0.96' },
    '65%': { opacity: '1' },
    '70%': { opacity: '0.99' },
    '75%': { opacity: '1' },
    '80%': { opacity: '0.97' },
    '85%': { opacity: '1' },
    '90%': { opacity: '0.98' },
    '95%': { opacity: '1' },
    '100%': { opacity: '0.97' },
  },

  // Scanline animation
  scanlines: {
    '0%': { transform: 'translateY(0)' },
    '100%': { transform: 'translateY(4px)' },
  },

  // Text cursor blink
  blink: {
    '0%, 50%': { opacity: '1' },
    '51%, 100%': { opacity: '0' },
  },

  // Typing cursor
  cursorBlink: {
    '0%, 100%': { borderColor: 'transparent' },
    '50%': { borderColor: '#0AFE60' },
  },

  // Glow pulse
  glowPulse: {
    '0%, 100%': { 
      boxShadow: '0 0 5px rgba(10, 254, 96, 0.3), 0 0 10px rgba(10, 254, 96, 0.2)',
    },
    '50%': { 
      boxShadow: '0 0 10px rgba(10, 254, 96, 0.5), 0 0 20px rgba(10, 254, 96, 0.3)',
    },
  },

  // Text glow pulse
  textGlowPulse: {
    '0%, 100%': { 
      textShadow: '0 0 5px rgba(10, 254, 96, 0.5)',
    },
    '50%': { 
      textShadow: '0 0 10px rgba(10, 254, 96, 0.8), 0 0 20px rgba(10, 254, 96, 0.4)',
    },
  },

  // Boot loading bar
  bootLoading: {
    '0%': { width: '0%' },
    '100%': { width: '100%' },
  },

  // Fade in
  fadeIn: {
    '0%': { opacity: '0' },
    '100%': { opacity: '1' },
  },

  // Type in effect
  typeIn: {
    '0%': { width: '0', opacity: '0' },
    '1%': { opacity: '1' },
    '100%': { width: '100%', opacity: '1' },
  },

  // Slide up
  slideUp: {
    '0%': { 
      opacity: '0',
      transform: 'translateY(10px)',
    },
    '100%': { 
      opacity: '1',
      transform: 'translateY(0)',
    },
  },

  // Noise/static effect
  noise: {
    '0%, 100%': { transform: 'translate(0, 0)' },
    '10%': { transform: 'translate(-1%, -1%)' },
    '20%': { transform: 'translate(1%, 1%)' },
    '30%': { transform: 'translate(-1%, 1%)' },
    '40%': { transform: 'translate(1%, -1%)' },
    '50%': { transform: 'translate(-1%, 0%)' },
    '60%': { transform: 'translate(1%, 0%)' },
    '70%': { transform: 'translate(0%, 1%)' },
    '80%': { transform: 'translate(0%, -1%)' },
    '90%': { transform: 'translate(-1%, -1%)' },
  },

  // Glitch text effect
  glitchText: {
    '0%, 100%': { transform: 'translate(0)' },
    '20%': { transform: 'translate(-2px, 2px)' },
    '40%': { transform: 'translate(-2px, -2px)' },
    '60%': { transform: 'translate(2px, 2px)' },
    '80%': { transform: 'translate(2px, -2px)' },
  },

  // Corner decoration pulse
  cornerPulse: {
    '0%, 100%': { opacity: '0.6' },
    '50%': { opacity: '1' },
  },
})
