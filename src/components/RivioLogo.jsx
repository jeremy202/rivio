import React from 'react'

/* Rivio bubbly wordmark — three gradient variants matching brand PDF */
export default function RivioLogo({ variant = 'fire', size = 1, withDot = true }) {
  const id = `rivio-grad-${variant}-${Math.random().toString(36).slice(2, 7)}`

  const gradients = {
    fire:     ['#ff4d4d', '#ff8c00'],
    candy:    ['#7060e8', '#e88fc7'],
    lavender: ['#e88fc7', '#9b8fff'],
  }

  const [from, to] = gradients[variant] || gradients.fire
  const w = 200 * size
  const h = 52 * size

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 * size }}>
      {withDot && (
        <div style={{
          width: 9 * size, height: 9 * size,
          borderRadius: '50%',
          background: '#05db64',
          flexShrink: 0,
          boxShadow: `0 0 ${8 * size}px #05db6480`,
        }} />
      )}
      <svg width={w} height={h} viewBox="0 0 200 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
        </defs>
        {/* Bubbly RIVIO lettering — recreated from brand */}
        <text
          x="2" y="43"
          fontFamily="'Nunito', 'Arial Rounded MT Bold', sans-serif"
          fontSize="50"
          fontWeight="900"
          fill={`url(#${id})`}
          letterSpacing="-1"
        >
          RIVIO
        </text>
      </svg>
    </div>
  )
}
