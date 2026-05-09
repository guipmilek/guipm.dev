import { css } from '@/styled-system/css'

interface TerminalHeaderProps {
  title: string
}

const headerStyle = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '12px 16px',
  backgroundColor: 'rgba(204, 213, 212, 0.9)',
  borderBottom: '2px solid',
  borderColor: 'borderSubtle',
  
  md: {
    padding: '14px 20px',
  },
})

const titleStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'background',
  fontWeight: 'normal',
  
  md: {
    fontSize: '1rem',
  },
})

const indicatorStyle = css({
  width: '12px',
  height: '12px',
  backgroundColor: 'backgroundSecondary',
  border: '1px solid',
  borderColor: 'backgroundPrimary',
})

export function TerminalHeader({ title }: TerminalHeaderProps) {
  return (
    <header className={headerStyle}>
      <span className={titleStyle}>{title}</span>
      <div className={indicatorStyle} aria-hidden="true" />
    </header>
  )
}
