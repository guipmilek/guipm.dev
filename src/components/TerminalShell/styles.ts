import { styled } from '@/styled-system/jsx'

export const ShellContainer = styled('div', {
  base: {
    position: 'relative',
    width: '100%',
    height: '100vh',
    padding: '8px',
    
    md: {
      padding: '16px',
    },
    
    lg: {
      padding: '24px',
    },
  },
})

export const ShellInner = styled('div', {
  base: {
    position: 'relative',
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'backgroundPrimary',
    border: '2px solid',
    borderColor: 'borderSubtle',
    overflow: 'hidden',
  },
})

export const ContentArea = styled('div', {
  base: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    overflow: 'hidden',
    
    md: {
      flexDirection: 'row',
    },
  },
})

export const MainContent = styled('div', {
  base: {
    flex: 1,
    overflow: 'auto',
    padding: '16px',
    
    md: {
      padding: '24px',
    },
  },
})

export const MobileNavToggle = styled('button', {
  base: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 16px',
    fontFamily: 'terminal',
    fontSize: '0.875rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'primary',
    backgroundColor: 'backgroundSecondary',
    borderBottom: '1px solid',
    borderColor: 'borderSubtle',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
    
    _hover: {
      backgroundColor: 'backgroundElevated',
    },
    
    md: {
      display: 'none',
    },
  },
})
