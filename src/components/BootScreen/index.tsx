'use client'

import { useEffect, useState } from 'react'

import { useTypingEffect } from '@/hooks/useTypingEffect'
import { css } from '@/styled-system/css'

interface BootScreenProps {
  onBootComplete: () => void
}

const containerStyle = css({
  position: 'fixed',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'backgroundPrimary',
  zIndex: 1000,
  animation: 'fadeOut 0.5s ease-out 3s forwards',
})

const logoStyle = css({
  fontSize: '3rem',
  fontWeight: 'bold',
  letterSpacing: '0.2em',
  color: 'primary',
  marginBottom: '2rem',
  textAlign: 'center',
  fontFamily: 'terminal',
  textShadow: '0 0 10px rgba(5, 182, 105, 0.5)',
})

const subtitleStyle = css({
  fontSize: '0.875rem',
  letterSpacing: '0.1em',
  color: 'textSecondary',
  marginBottom: '3rem',
  fontFamily: 'terminal',
})

const promptStyle = css({
  fontSize: '1rem',
  letterSpacing: '0.05em',
  color: 'primary',
  fontFamily: 'terminal',
  minHeight: '1.5rem',
})

const cursorStyle = css({
  display: 'inline-block',
  width: '10px',
  height: '1.2em',
  backgroundColor: 'primary',
  marginLeft: '2px',
  animation: 'blink 0.8s infinite',
})

const messageStyle = css({
  fontSize: '0.875rem',
  color: 'textSecondary',
  marginTop: '2rem',
  fontFamily: 'terminal',
  letterSpacing: '0.05em',
  animation: 'pulse 1s infinite 2.5s',
})

export function BootScreen({ onBootComplete }: BootScreenProps) {
  const { displayedText } = useTypingEffect({
    text: 'GUIPM.DEV',
    speed: 80,
    delay: 500,
  })

  const [showPrompt, setShowPrompt] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPrompt(true)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      onBootComplete()
    }, 3800)

    return () => clearTimeout(timer)
  }, [onBootComplete])

  return (
    <div className={containerStyle}>
      <div className={logoStyle}>{displayedText}</div>
      <div className={subtitleStyle}>AN LM-LINK PRODUCT</div>
      {showPrompt && (
        <div className={promptStyle}>
          PRESS ANY KEY TO CONTINUE
          <span className={cursorStyle} />
        </div>
      )}
      <div className={messageStyle}>Initializing systems...</div>
    </div>
  )
}
