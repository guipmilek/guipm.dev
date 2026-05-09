'use client'

import { useState, type ComponentType } from 'react'

import { css } from '@/styled-system/css'

import { CornerDecorations } from '../components/CornerDecorations'
import { TerminalHeader } from '../components/TerminalHeader'
import { TerminalSidebar } from '../components/TerminalSidebar'
import { AboutSection } from '../components/sections/AboutSection'
import { ContactSection } from '../components/sections/ContactSection'
import { ProjectsSection } from '../components/sections/ProjectsSection'
import { StackSection } from '../components/sections/StackSection'

type Section = 'about' | 'projects' | 'stack' | 'contact'

interface NavItem {
  id: Section
  label: string
}

const navItems: NavItem[] = [
  { id: 'about', label: 'ABOUT ME' },
  { id: 'projects', label: 'PROJECT FILES' },
  { id: 'stack', label: 'TECH STACK' },
  { id: 'contact', label: 'CONTACT LINK' },
]

const sections: Record<Section, ComponentType> = {
  about: AboutSection,
  projects: ProjectsSection,
  stack: StackSection,
  contact: ContactSection,
}

const pageStyle = css({
  minHeight: '100dvh',
  width: '100%',
  padding: { base: '0', md: '18px', xl: '28px' },
  display: 'grid',
  placeItems: 'center',
  background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.08), transparent 34rem), #000',
  color: 'var(--crt-white)',
  overflow: { base: 'auto', md: 'hidden' },
})

const terminalFrameStyle = css({
  position: 'relative',
  width: '100%',
  minHeight: '100dvh',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  background:
    'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 4px), linear-gradient(180deg, #1b1b1b 0%, #080808 100%)',
  border: '1px solid rgba(244,246,239,0.3)',
  borderRadius: { base: '0', md: '34px', xl: '54px' },
  boxShadow: {
    base: 'inset 0 0 60px rgba(0,0,0,0.85)',
    md: '0 0 0 14px rgba(255,255,255,0.035), 0 28px 90px rgba(0,0,0,0.8), inset 0 0 90px rgba(0,0,0,0.92)',
  },
  isolation: 'isolate',

  md: {
    maxWidth: '1440px',
    height: 'min(900px, calc(100dvh - 36px))',
    minHeight: '620px',
  },

  _before: {
    content: '""',
    position: 'absolute',
    inset: 0,
    zIndex: 5,
    pointerEvents: 'none',
    background:
      'radial-gradient(ellipse at center, transparent 48%, rgba(0,0,0,0.42) 100%), repeating-linear-gradient(0deg, rgba(0,0,0,0.3) 0 1px, transparent 1px 3px)',
    mixBlendMode: 'multiply',
  },

  _after: {
    content: '""',
    position: 'absolute',
    inset: 0,
    zIndex: 6,
    pointerEvents: 'none',
    background:
      'linear-gradient(90deg, rgba(10,254,96,0.035), transparent 16%, transparent 84%, rgba(10,254,96,0.035))',
    animation: 'phosphorFlicker 6s steps(1, end) infinite',
  },
})

const bootFrameStyle = css({
  alignItems: 'center',
  justifyContent: 'center',
  padding: { base: '28px', md: '56px' },
  textAlign: 'center',
})

const bootMarkStyle = css({
  fontSize: { base: 'clamp(4rem, 20vw, 8rem)', md: 'clamp(8rem, 13vw, 12rem)' },
  lineHeight: 0.72,
  letterSpacing: '-0.05em',
  color: 'rgba(244,246,239,0.82)',
  textTransform: 'uppercase',
  textShadow: '8px 0 rgba(244,246,239,0.2), -8px 0 rgba(244,246,239,0.08)',
})

const bootSubStyle = css({
  marginTop: '14px',
  marginLeft: { md: '22vw' },
  color: 'rgba(244,246,239,0.48)',
  fontSize: { base: '1.2rem', md: '1.7rem' },
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
})

const bootButtonStyle = css({
  marginTop: { base: '72px', md: '96px' },
  color: 'var(--crt-white)',
  background: 'transparent',
  border: '2px solid rgba(244,246,239,0.72)',
  padding: '10px 22px',
  minWidth: { base: 'min(100%, 280px)', md: '360px' },
  cursor: 'pointer',
  fontSize: { base: '1.45rem', md: '1.9rem' },
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  boxShadow: 'inset 0 0 0 3px #111',
  animation: 'terminalPulse 1.8s steps(2, end) infinite',

  _hover: {
    color: '#050505',
    background: 'var(--crt-white)',
  },
})

const bootLoaderStyle = css({
  position: 'relative',
  width: { base: 'min(100%, 360px)', md: '520px' },
  height: '34px',
  margin: '36px auto 0',
  border: '3px dotted var(--crt-white)',
  background: 'rgba(244,246,239,0.14)',
  overflow: 'hidden',

  _before: {
    content: '""',
    position: 'absolute',
    inset: '5px',
    background: 'rgba(244,246,239,0.5)',
    transformOrigin: 'left',
    animation: 'bootBar 2.6s steps(12, end) infinite',
  },
})

const workspaceStyle = css({
  position: 'relative',
  zIndex: 2,
  display: 'flex',
  flex: 1,
  minHeight: 0,
  flexDirection: 'column',
  padding: { base: '12px', md: '22px 28px 14px' },
  gap: { base: '12px', md: '22px' },

  md: {
    flexDirection: 'row',
  },
})

const contentPaneStyle = css({
  position: 'relative',
  flex: 1,
  minWidth: 0,
  minHeight: { base: '58dvh', md: 0 },
  display: 'flex',
  flexDirection: 'column',
  border: '2px solid rgba(244,246,239,0.55)',
  background: 'rgba(0,0,0,0.35)',
  boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.8), inset 0 0 70px rgba(0,0,0,0.55)',
})

const contentBarStyle = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',
  minHeight: '44px',
  padding: { base: '7px 10px', md: '9px 16px' },
  color: '#050505',
  background: 'rgba(244,246,239,0.72)',
  borderBottom: '2px solid rgba(244,246,239,0.62)',
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
  fontSize: { base: '1.25rem', md: '1.45rem' },
})

const contentMetaStyle = css({
  display: { base: 'none', sm: 'inline' },
  color: 'rgba(0,0,0,0.7)',
})

const contentViewportStyle = css({
  flex: 1,
  minHeight: 0,
  overflowY: 'auto',
  padding: { base: '16px', md: '26px', xl: '34px' },
})

const terminalFooterStyle = css({
  position: 'relative',
  zIndex: 2,
  display: { base: 'none', md: 'grid' },
  gridTemplateColumns: '1fr auto 1fr',
  alignItems: 'end',
  padding: '0 38px 22px',
  color: 'rgba(244,246,239,0.4)',
  fontSize: '1.15rem',
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
})

const footerMetricStyle = css({
  display: 'flex',
  gap: '12px',
  alignItems: 'baseline',

  _last: {
    justifyContent: 'flex-end',
  },
})

const footerNumberStyle = css({
  color: 'rgba(244,246,239,0.88)',
  fontSize: '3rem',
  lineHeight: 0.8,
})

export default function HomePage() {
  const [bootComplete, setBootComplete] = useState(false)
  const [activeSection, setActiveSection] = useState<Section>('about')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const ActiveSection = sections[activeSection]
  const activeTitle = navItems.find(item => item.id === activeSection)?.label || 'TERMINAL'

  if (!bootComplete) {
    return (
      <main className={pageStyle}>
        <section className={`${terminalFrameStyle} ${bootFrameStyle}`} aria-label="GUIPM.DEV boot screen">
          <CornerDecorations />
          <div>
            <h1 className={bootMarkStyle}>SEVASTOLINK</h1>
            <p className={bootSubStyle}>GUIPM.DEV // LM-LINK TECHNICAL NODE</p>
            <button className={bootButtonStyle} onClick={() => setBootComplete(true)}>
              Press me to continue
            </button>
            <div className={bootLoaderStyle} aria-hidden="true" />
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className={pageStyle}>
      <section className={terminalFrameStyle} aria-label="GUIPM.DEV personal terminal">
        <CornerDecorations />

        <TerminalHeader
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          title={activeTitle}
        />

        <div className={workspaceStyle}>
          <TerminalSidebar
            navItems={navItems}
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            isOpen={sidebarOpen}
          />

          <section className={contentPaneStyle}>
            <div className={contentBarStyle}>
              <span>{activeTitle}</span>
              <span className={contentMetaStyle}>GUIPM.DEV // NODE 04</span>
            </div>
            <div className={contentViewportStyle}>
              <ActiveSection />
            </div>
          </section>
        </div>

        <footer className={terminalFooterStyle} aria-hidden="true">
          <div className={footerMetricStyle}>
            <span>Power available</span>
            <span className={footerNumberStyle}>05</span>
          </div>
          <span>(C) LM-LINK DATA SYSTEMS</span>
          <div className={footerMetricStyle}>
            <span>Network capacity</span>
            <span className={footerNumberStyle}>10/14</span>
          </div>
        </footer>
      </section>
    </main>
  )
}
