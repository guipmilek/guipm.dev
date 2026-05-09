'use client'

import { css, cx } from '@/styled-system/css'

interface NavItem {
  id: 'about' | 'projects' | 'stack' | 'contact'
  label: string
}

interface TerminalSidebarProps {
  navItems: NavItem[]
  activeSection: 'about' | 'projects' | 'stack' | 'contact'
  onSectionChange: (section: 'about' | 'projects' | 'stack' | 'contact') => void
  isOpen: boolean
}

const sidebarStyle = css({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  width: '100%',
  flexShrink: 0,
  padding: { base: '0', md: '70px 0 0' },

  md: {
    width: '280px',
  },
})

const hiddenStyle = css({
  display: 'none',
})

const folderLabelStyle = css({
  color: 'rgba(244,246,239,0.48)',
  fontSize: { base: '1rem', md: '1.55rem' },
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  paddingLeft: { base: '4px', md: '0' },
  marginBottom: { base: '0', md: '8px' },
})

const navListStyle = css({
  display: 'grid',
  gridTemplateColumns: { base: 'repeat(2, minmax(0, 1fr))', sm: 'repeat(4, minmax(0, 1fr))', md: '1fr' },
  gap: { base: '8px', md: '10px' },
})

const navButtonStyle = css({
  position: 'relative',
  minHeight: { base: '54px', md: '88px' },
  width: '100%',
  padding: { base: '9px 10px', md: '14px 12px' },
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  color: 'rgba(244,246,239,0.72)',
  background: 'rgba(0,0,0,0.18)',
  border: '2px solid rgba(244,246,239,0.38)',
  cursor: 'pointer',
  textAlign: 'left',
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
  transition: 'background 120ms steps(2, end), color 120ms steps(2, end), border-color 120ms steps(2, end)',

  _hover: {
    color: 'var(--crt-white)',
    borderColor: 'rgba(244,246,239,0.9)',
  },
})

const navButtonActiveStyle = css({
  color: '#050505',
  background: 'rgba(244,246,239,0.88)',
  borderColor: 'var(--crt-white)',
  boxShadow: '8px 0 0 rgba(244,246,239,0.88)',

  md: {
    _after: {
      content: '""',
      position: 'absolute',
      top: '50%',
      right: '-54px',
      width: '52px',
      height: '3px',
      background: 'rgba(244,246,239,0.88)',
      transform: 'translateY(-50%)',
    },
  },
})

const navIndexStyle = css({
  color: 'inherit',
  opacity: 0.62,
  fontSize: { base: '0.95rem', md: '1.05rem' },
})

const navLabelStyle = css({
  fontSize: { base: '1.05rem', md: '1.55rem' },
  lineHeight: 1,
})

export function TerminalSidebar({
  navItems,
  activeSection,
  onSectionChange,
  isOpen,
}: TerminalSidebarProps) {
  return (
    <aside className={cx(sidebarStyle, !isOpen && hiddenStyle)}>
      <div className={folderLabelStyle}>
        FOLDERS
      </div>

      <div className={navListStyle}>
        {navItems.map((item, index) => {
          const isActive = activeSection === item.id

          return (
            <button
              key={item.id}
              className={cx(navButtonStyle, isActive && navButtonActiveStyle)}
              onClick={() => onSectionChange(item.id)}
              type="button"
              aria-current={isActive ? 'page' : undefined}
            >
              <span className={navIndexStyle}>0{index + 1}</span>
              <span className={navLabelStyle}>{'>'}{item.label}</span>
            </button>
          )
        })}
      </div>
    </aside>
  )
}
