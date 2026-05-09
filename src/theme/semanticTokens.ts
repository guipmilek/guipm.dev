import { defineSemanticTokens } from '@pandacss/dev'

export const semanticTokens = defineSemanticTokens({
  colors: {
    // Primary colors
    primary: { value: '{colors.terminal.green}' },
    primaryGlow: { value: '{colors.terminal.greenGlow}' },
    primaryDim: { value: '{colors.terminal.greenDim}' },
    
    // Warning/Accent
    warning: { value: '{colors.terminal.amber}' },
    warningGlow: { value: '{colors.terminal.amberGlow}' },
    
    // Backgrounds
    background: { value: '{colors.background.base}' },
    backgroundPrimary: { value: '{colors.background.primary}' },
    backgroundSecondary: { value: '{colors.background.secondary}' },
    backgroundElevated: { value: '{colors.background.elevated}' },
    
    // Terminal effects
    scanline: { value: '{colors.terminal.scanline}' },
    noise: { value: '{colors.terminal.noise}' },
    
    // Borders
    borderSubtle: { value: '{colors.border.subtle}' },
    borderDefault: { value: '{colors.border.default}' },
    borderActive: { value: '{colors.border.active}' },
    
    // Text
    title: { value: '{colors.text.primary}' },
    text: { value: '{colors.text.primary}' },
    textSecondary: { value: '{colors.text.secondary}' },
    textMuted: { value: '{colors.text.muted}' },
    textAccent: { value: '{colors.text.accent}' },
    textWarning: { value: '{colors.text.warning}' },
  },
  
  shadows: {
    glow: { value: '0 0 10px {colors.terminal.greenGlow}, 0 0 20px {colors.terminal.greenGlow}' },
    glowSm: { value: '0 0 5px {colors.terminal.greenGlow}' },
    glowLg: { value: '0 0 20px {colors.terminal.greenGlow}, 0 0 40px {colors.terminal.greenGlow}' },
    textGlow: { value: '0 0 8px {colors.terminal.green}' },
  },
})
