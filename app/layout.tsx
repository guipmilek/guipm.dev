import type { Metadata, Viewport } from 'next'
import { ReactNode } from 'react'

import '../styles/globals.css'
import { fontClassName } from '../styles/fonts'

type RootLayoutProps = {
  children: ReactNode
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
  themeColor: '#0a0a0a',
}

export const metadata: Metadata = {
  title: 'GUIPM.DEV // PERSONAL TERMINAL',
  description: 'Portfolio técnico de Guilherme Preveda Milek - Full-stack Developer',
  keywords: ['portfolio', 'developer', 'full-stack', 'react', 'nextjs', 'nodejs', 'terminal'],
  authors: [{ name: 'Guilherme Preveda Milek' }],
  openGraph: {
    title: 'GUIPM.DEV // PERSONAL TERMINAL',
    description: 'Portfolio técnico de Guilherme Preveda Milek',
    type: 'website',
  },
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR" className={fontClassName} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0a0a0a" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
