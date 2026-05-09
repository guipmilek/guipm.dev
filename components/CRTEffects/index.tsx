'use client'

import { css } from '@/styled-system/css'

const scanlinesStyle = css({
  position: 'fixed',
  inset: 0,
  pointerEvents: 'none',
  zIndex: 9999,
  background: `repeating-linear-gradient(
    0deg,
    rgba(0, 0, 0, 0.15),
    rgba(0, 0, 0, 0.15) 1px,
    transparent 1px,
    transparent 2px
  )`,
  animation: 'scanlines 0.1s linear infinite',
})

const vignetteStyle = css({
  position: 'fixed',
  inset: 0,
  pointerEvents: 'none',
  zIndex: 9998,
  background: `radial-gradient(
    ellipse at center,
    transparent 0%,
    transparent 60%,
    rgba(0, 0, 0, 0.4) 100%
  )`,
})

const noiseStyle = css({
  position: 'fixed',
  inset: 0,
  pointerEvents: 'none',
  zIndex: 9997,
  opacity: 0.03,
  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
})

const flickerStyle = css({
  position: 'fixed',
  inset: 0,
  pointerEvents: 'none',
  zIndex: 9996,
  animation: 'flicker 0.15s infinite',
  background: 'transparent',
})

export function CRTEffects() {
  return (
    <>
      <div className={scanlinesStyle} aria-hidden="true" />
      <div className={vignetteStyle} aria-hidden="true" />
      <div className={noiseStyle} aria-hidden="true" />
      <div className={flickerStyle} aria-hidden="true" />
    </>
  )
}
