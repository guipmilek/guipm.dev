import { Share_Tech_Mono, VT323 } from 'next/font/google'

import { cx } from '@/styled-system/css'

// VT323 - Retro terminal-style font similar to old CRT monitors
// Share Tech Mono - Clean monospace for body text
const vt323 = VT323({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sevastopol',
})

const shareTechMono = Share_Tech_Mono({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
})

export const fontClassName = cx(vt323.variable, shareTechMono.variable)
export const terminalFont = vt323
export const monoFont = shareTechMono
