'use client'

import { css, cx } from '@/styled-system/css'

interface TerminalCommandProps {
  input: string
  output: string
  isError?: boolean
}

const containerStyle = css({
  marginBottom: '1rem',
  fontFamily: 'terminal',
  fontSize: '0.875rem',
  lineHeight: '1.5',
})

const inputStyle = css({
  color: 'primary',
  marginBottom: '0.5rem',
  letterSpacing: '0.05em',
})

const outputStyle = css({
  whiteSpace: 'pre-wrap',
  wordBreak: 'break-word',
  color: 'text',
  padding: '0.5rem 1rem',
  backgroundColor: 'rgba(19, 66, 19, 0.3)',
  borderLeft: '2px solid',
  borderColor: 'primary',
  fontSize: '0.75rem',
})

const errorStyle = css({
  color: 'accent',
})

export function TerminalCommand({
  input,
  output,
  isError,
}: TerminalCommandProps) {
  return (
    <div className={containerStyle}>
      <div className={inputStyle}>
        {'>'}_ {input}
      </div>
      {output && (
        <div className={cx(outputStyle, isError && errorStyle)}>
          {output}
        </div>
      )}
    </div>
  )
}
