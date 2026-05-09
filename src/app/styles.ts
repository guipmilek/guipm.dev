import { styled } from '@/styled-system/jsx'

export const TerminalContainer = styled('div', {
  base: {
    position: 'relative',
    width: '100vw',
    height: '100vh',
    maxWidth: '100%',
    overflow: 'hidden',
    backgroundColor: 'background',
  },
})

export const TerminalContent = styled('main', {
  base: {
    position: 'relative',
    width: '100%',
    height: '100%',
    zIndex: 1,
  },
})
