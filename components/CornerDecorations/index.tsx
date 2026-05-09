'use client'

import { css, cx } from '@/styled-system/css'

const cornerStyle = css({
  position: 'absolute',
  zIndex: 4,
  width: { base: '44px', md: '82px' },
  height: { base: '44px', md: '82px' },
  pointerEvents: 'none',
  opacity: 0.7,
  animation: 'terminalPulse 3.2s steps(2, end) infinite',
})

const topLeftStyle = css({
  top: { base: '10px', md: '34px' },
  left: { base: '10px', md: '34px' },
  borderTop: '2px solid var(--crt-green-dim)',
  borderLeft: '2px solid var(--crt-green-dim)',
})

const topRightStyle = css({
  top: { base: '10px', md: '34px' },
  right: { base: '10px', md: '34px' },
  borderTop: '2px solid var(--crt-green-dim)',
  borderRight: '2px solid var(--crt-green-dim)',
})

const bottomLeftStyle = css({
  bottom: { base: '10px', md: '34px' },
  left: { base: '10px', md: '34px' },
  borderBottom: '2px solid var(--crt-green-dim)',
  borderLeft: '2px solid var(--crt-green-dim)',
})

const bottomRightStyle = css({
  bottom: { base: '10px', md: '34px' },
  right: { base: '10px', md: '34px' },
  borderBottom: '2px solid var(--crt-green-dim)',
  borderRight: '2px solid var(--crt-green-dim)',
})

export function CornerDecorations() {
  return (
    <>
      <div className={cx(cornerStyle, topLeftStyle)} />
      <div className={cx(cornerStyle, topRightStyle)} />
      <div className={cx(cornerStyle, bottomLeftStyle)} />
      <div className={cx(cornerStyle, bottomRightStyle)} />
    </>
  )
}
