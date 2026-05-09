import { css } from '@/styled-system/css'

const cornerBase = css({
  position: 'absolute',
  width: '24px',
  height: '24px',
  borderColor: 'primary',
  opacity: 0.6,
  animation: 'cornerPulse 2s ease-in-out infinite',
  pointerEvents: 'none',
  
  md: {
    width: '32px',
    height: '32px',
  },
})

const cornerTL = css({
  top: '4px',
  left: '4px',
  borderTop: '2px solid',
  borderLeft: '2px solid',
  
  md: {
    top: '8px',
    left: '8px',
  },
  
  lg: {
    top: '12px',
    left: '12px',
  },
})

const cornerTR = css({
  top: '4px',
  right: '4px',
  borderTop: '2px solid',
  borderRight: '2px solid',
  
  md: {
    top: '8px',
    right: '8px',
  },
  
  lg: {
    top: '12px',
    right: '12px',
  },
})

const cornerBL = css({
  bottom: '4px',
  left: '4px',
  borderBottom: '2px solid',
  borderLeft: '2px solid',
  
  md: {
    bottom: '8px',
    left: '8px',
  },
  
  lg: {
    bottom: '12px',
    left: '12px',
  },
})

const cornerBR = css({
  bottom: '4px',
  right: '4px',
  borderBottom: '2px solid',
  borderRight: '2px solid',
  
  md: {
    bottom: '8px',
    right: '8px',
  },
  
  lg: {
    bottom: '12px',
    right: '12px',
  },
})

export function CornerDecorations() {
  return (
    <>
      <div className={`${cornerBase} ${cornerTL}`} aria-hidden="true" />
      <div className={`${cornerBase} ${cornerTR}`} aria-hidden="true" />
      <div className={`${cornerBase} ${cornerBL}`} aria-hidden="true" />
      <div className={`${cornerBase} ${cornerBR}`} aria-hidden="true" />
    </>
  )
}
