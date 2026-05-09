import { css } from '../styled-system/css'

export const TerminalContainer = css({
  position: 'relative',
  width: '100%',
  minHeight: '100vh',
  backgroundColor: 'var(--colors-bg-base)',
  color: 'var(--colors-text-primary)',
  fontFamily: 'var(--font-sevastopol)',
  overflow: 'hidden',
  _after: {
    content: '""',
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    backgroundImage: 'linear-gradient(0deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px)',
    backgroundSize: '100% 2px',
    animation: 'scanlines 8s linear infinite',
  },
})

export const TerminalContent = css({
  position: 'relative',
  width: '100%',
  height: '100%',
  zIndex: 1,
  overflow: 'auto',
})
