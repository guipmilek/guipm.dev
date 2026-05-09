'use client'

import { FiFolder, FiMail, FiTerminal, FiUser } from 'react-icons/fi'

import { css, cx } from '@/styled-system/css'

type Section = 'about' | 'projects' | 'stack' | 'contact'

interface TerminalSidebarProps {
  activeSection: Section
  onSectionChange: (section: Section) => void
  isOpen: boolean
}

const sidebarStyle = css({
  display: 'none',
  flexDirection: 'column',
  width: '200px',
  minWidth: '200px',
  backgroundColor: 'backgroundPrimary',
  borderRight: '1px solid',
  borderColor: 'borderSubtle',
  padding: '16px',
  
  md: {
    display: 'flex',
  },
  
  lg: {
    width: '220px',
    minWidth: '220px',
  },
})

const sidebarOpenStyle = css({
  display: 'flex',
  position: 'absolute',
  top: '100px',
  left: 0,
  right: 0,
  zIndex: 100,
  width: '100%',
  backgroundColor: 'backgroundSecondary',
  borderBottom: '1px solid',
  borderColor: 'borderSubtle',
  
  md: {
    position: 'relative',
    top: 'auto',
    width: '200px',
    borderBottom: 'none',
  },
})

const labelStyle = css({
  fontFamily: 'terminal',
  fontSize: '0.75rem',
  letterSpacing: '0.15em',
  textTransform: 'uppercase',
  color: 'textSecondary',
  marginBottom: '12px',
  paddingLeft: '4px',
})

const navListStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  
  md: {
    gap: '4px',
  },
})

const navItemStyle = css({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '12px',
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
  color: 'text',
  backgroundColor: 'transparent',
  border: '2px solid',
  borderColor: 'borderSubtle',
  cursor: 'pointer',
  transition: 'all 0.15s ease',
  textAlign: 'left',
  width: '100%',
  
  _hover: {
    borderColor: 'primary',
    color: 'primary',
  },
  
  md: {
    padding: '10px 12px',
  },
})

const navItemActiveStyle = css({
  backgroundColor: 'primary',
  borderColor: 'primary',
  color: 'background',
  
  _hover: {
    backgroundColor: 'primary',
    borderColor: 'primary',
    color: 'background',
  },
})

const iconStyle = css({
  width: '16px',
  height: '16px',
  flexShrink: 0,
})

const sections: { id: Section; label: string; icon: typeof FiUser }[] = [
  { id: 'about', label: 'ABOUT', icon: FiUser },
  { id: 'projects', label: 'PROJECTS', icon: FiFolder },
  { id: 'stack', label: 'STACK', icon: FiTerminal },
  { id: 'contact', label: 'CONTACT', icon: FiMail },
]

export function TerminalSidebar({ 
  activeSection, 
  onSectionChange, 
  isOpen 
}: TerminalSidebarProps) {
  return (
    <aside className={cx(sidebarStyle, isOpen && sidebarOpenStyle)}>
      <span className={labelStyle}>FOLDERS</span>
      <nav className={navListStyle}>
        {sections.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={cx(navItemStyle, activeSection === id && navItemActiveStyle)}
            onClick={() => onSectionChange(id)}
            aria-current={activeSection === id ? 'page' : undefined}
          >
            <Icon className={iconStyle} />
            <span>{'>'}{ label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}
