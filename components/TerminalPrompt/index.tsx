'use client'

import { useEffect, useRef } from 'react'

import { TerminalCommand } from '../components/TerminalCommand'
import { useTerminal } from '../hooks/useTerminal'
import { css, cx } from '@/styled-system/css'

interface TerminalPromptProps {
  onNavigate?: (section: string) => void
}

const containerStyle = css({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  fontFamily: 'terminal',
  fontSize: '0.875rem',
})

const historyStyle = css({
  flex: 1,
  overflowY: 'auto',
  padding: '1rem',
  marginBottom: '1rem',
  borderBottom: '1px solid',
  borderColor: 'borderSubtle',
})

const inputStyle = css({
  padding: '0.75rem 1rem',
})

const inputContainerStyle = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  color: 'primary',
  fontSize: '0.875rem',
  fontFamily: 'terminal',
})

const promptStyle = css({
  fontWeight: 'bold',
  letterSpacing: '0.05em',
})

const inputFieldStyle = css({
  flex: 1,
  backgroundColor: 'transparent',
  border: 'none',
  color: 'primary',
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  outline: 'none',
  caretColor: 'primary',
  letterSpacing: '0.05em',
  
  _placeholder: {
    color: 'rgba(5, 182, 105, 0.3)',
  },
})

export function TerminalPrompt({ onNavigate }: TerminalPromptProps) {
  const { history, currentInput, setCurrentInput, executeCommand, getPreviousCommand, getNextCommand } = useTerminal({
    onCommand: (cmd) => {
      const lowerCmd = cmd.toLowerCase()
      if (['about', 'projects', 'stack', 'contact'].includes(lowerCmd)) {
        onNavigate?.(lowerCmd)
      }
    },
  })

  const inputRef = useRef<HTMLInputElement>(null)
  const historyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight
    }
  }, [history])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      executeCommand(currentInput)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      getPreviousCommand()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      getNextCommand()
    }
  }

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <div className={containerStyle}>
      <div className={historyStyle} ref={historyRef}>
        {history.length === 0 && (
          <div style={{ color: 'var(--colors-textSecondary)', fontSize: '0.75rem' }}>
            Type 'help' for available commands or navigate using the sidebar
          </div>
        )}
        {history.map((cmd, idx) => (
          <TerminalCommand
            key={idx}
            input={cmd.input}
            output={cmd.output}
            isError={cmd.isError}
          />
        ))}
      </div>

      <div className={inputStyle}>
        <div className={inputContainerStyle}>
          <span className={promptStyle}>{'>'}_ </span>
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type command..."
            className={inputFieldStyle}
            autoComplete="off"
            spellCheck="false"
          />
        </div>
      </div>
    </div>
  )
}
