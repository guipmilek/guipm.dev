'use client'

import { ReactNode, useState } from 'react'

import { CornerDecorations } from '../CornerDecorations'
import { TerminalHeader } from '../TerminalHeader'
import { TerminalSidebar } from '../TerminalSidebar'
import {
  ContentArea,
  MainContent,
  MobileNavToggle,
  ShellContainer,
  ShellInner,
} from './styles'

type Section = 'about' | 'projects' | 'stack' | 'contact'

interface TerminalShellProps {
  children: ReactNode
  activeSection: Section
  onSectionChange: (section: Section) => void
}

export function TerminalShell({ 
  children, 
  activeSection, 
  onSectionChange 
}: TerminalShellProps) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)

  const handleSectionChange = (section: Section) => {
    onSectionChange(section)
    setIsMobileNavOpen(false)
  }

  return (
    <ShellContainer>
      <CornerDecorations />
      <ShellInner>
        <TerminalHeader title="PERSONAL TERMINAL" />
        
        {/* Mobile nav toggle */}
        <MobileNavToggle 
          onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
          aria-label="Toggle navigation"
        >
          {'>'}FOLDERS
        </MobileNavToggle>

        <ContentArea>
          <TerminalSidebar 
            activeSection={activeSection}
            onSectionChange={handleSectionChange}
            isOpen={isMobileNavOpen}
          />
          <MainContent>
            {children}
          </MainContent>
        </ContentArea>
      </ShellInner>
    </ShellContainer>
  )
}
