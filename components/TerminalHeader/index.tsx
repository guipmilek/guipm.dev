'use client'

import { css } from '@/styled-system/css'

interface TerminalHeaderProps {
  title: string
  onToggleSidebar?: () => void
}

const headerStyle = css({
  position: 'relative',
  zIndex: 3,
  display: 'grid',
  gridTemplateColumns: '1fr auto',
  alignItems: 'center',
  gap: '12px',
  margin: { base: '12px 12px 0', md: '34px 48px 0' },
  minHeight: { base: '44px', md: '52px' },
  padding: { base: '6px 8px 6px 14px', md: '8px 10px 8px 18px' },
  color: '#171717',
  background: 'linear-gradient(180deg, rgba(244,246,239,0.8), rgba(142,145,140,0.82))',
  border: '2px solid rgba(244,246,239,0.55)',
  boxShadow: 'inset 0 -5px 0 rgba(0,0,0,0.12)',
  textTransform: 'uppercase',
})

const titleStyle = css({
  display: 'flex',
  alignItems: 'baseline',
  gap: { base: '8px', md: '16px' },
  minWidth: 0,
})

const productStyle = css({
  fontSize: { base: '1.35rem', md: '1.75rem' },
  letterSpacing: '0.04em',
  whiteSpace: 'nowrap',
})

const activeStyle = css({
  display: { base: 'none', sm: 'inline' },
  color: 'rgba(0,0,0,0.56)',
  fontSize: { base: '1rem', md: '1.2rem' },
  letterSpacing: '0.08em',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

const controlsStyle = css({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
})

const statusBlockStyle = css({
  display: { base: 'none', md: 'block' },
  width: '30px',
  height: '30px',
  background: '#2d2d2d',
  border: '1px solid rgba(0,0,0,0.3)',
})

const toggleStyle = css({
  width: '34px',
  height: '34px',
  display: 'grid',
  placeItems: 'center',
  color: '#151515',
  background: 'transparent',
  border: '1px solid rgba(0,0,0,0.5)',
  cursor: 'pointer',
  fontSize: '1.25rem',
  lineHeight: 1,

  _hover: {
    background: '#151515',
    color: 'var(--crt-white)',
  },
})

export function TerminalHeader({ title, onToggleSidebar }: TerminalHeaderProps) {
  return (
    <header className={headerStyle}>
      <div className={titleStyle}>
        <span className={productStyle}>Personal Terminal</span>
        <span className={activeStyle}>/ {title}</span>
      </div>
      <div className={controlsStyle}>
        <span className={statusBlockStyle} aria-hidden="true" />
      {onToggleSidebar && (
        <button
            className={toggleStyle}
          onClick={onToggleSidebar}
            type="button"
            aria-label="Toggle folders"
        >
            ==
        </button>
      )}
      </div>
    </header>
  )
}
