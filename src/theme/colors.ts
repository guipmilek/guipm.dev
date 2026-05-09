import { defineTokens } from '@pandacss/dev'

// Sevastolink Color Palette from Alien: Isolation
// https://github.com/paulopacitti/sevastolink
export const colors = defineTokens.colors({
  // Core Sevastolink colors
  sevastolink: {
    // Backgrounds
    xenomorphSkin: { value: '#0c290c' },      // Deep dark green background
    terminalGreen: { value: '#134213' },      // Secondary background
    
    // Primary accents
    seegsonGreen: { value: '#05b669' },       // Primary accent (bright green)
    seegsonGreenDim: { value: '#047D44' },    // Dimmed green
    seegsonGreenDark: { value: '#087A25' },   // Dark green
    
    // Special accents
    acidBlood: { value: '#f07826' },          // Warning/highlight (orange)
    
    // Text colors
    hypersleepWhite: { value: '#ccd5d4' },    // Primary text
    syntheticSkin: { value: '#7a807f' },      // Muted text/borders
    
    // Additional UI colors from design system
    white: { value: '#FFFFFF' },
    brightGreen: { value: '#0AFE60' },        // Bright neon green
    mediumGreen: { value: '#047D44' },        // Medium green
    darkGreen: { value: '#087A25' },          // Dark green
  },
  
  // Background variations
  background: {
    base: { value: '#0a0a0a' },
    primary: { value: '#0c290c' },
    secondary: { value: '#134213' },
    elevated: { value: '#1a3a1a' },
  },
  
  // Terminal specific
  terminal: {
    green: { value: '#0AFE60' },
    greenGlow: { value: 'rgba(10, 254, 96, 0.3)' },
    greenDim: { value: '#047D44' },
    amber: { value: '#f07826' },
    amberGlow: { value: 'rgba(240, 120, 38, 0.3)' },
    scanline: { value: 'rgba(10, 254, 96, 0.03)' },
    noise: { value: 'rgba(255, 255, 255, 0.02)' },
  },
  
  // Border colors
  border: {
    subtle: { value: '#1a3a1a' },
    default: { value: '#2a4a2a' },
    active: { value: '#0AFE60' },
  },
  
  // Text colors  
  text: {
    primary: { value: '#ccd5d4' },
    secondary: { value: '#7a807f' },
    muted: { value: '#4a5a4a' },
    accent: { value: '#0AFE60' },
    warning: { value: '#f07826' },
  },
})
