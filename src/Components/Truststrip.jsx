// src/Components/TrustStrip.jsx
// ✅ 100% inline styles — works regardless of Tailwind config
// ✅ Matches design: headline + logo pills + star rating

const LOGOS = ['TechCorp', 'BuildX', 'LaunchPad', 'DevHive', 'Scalify']

function LogoPill({ name }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding:      '10px 24px',
        borderRadius: 999,
        border:       hovered ? '1.5px solid #60A5FA' : '1.5px solid #E5E7EB',
        fontSize:     14,
        fontWeight:   600,
        color:        hovered ? '#2563EB' : '#6B7280',
        background:   hovered ? '#EFF6FF' : '#FFFFFF',
        cursor:       'default',
        transition:   'all 0.2s ease',
        userSelect:   'none',
      }}
    >
      {name}
    </div>
  )
}

import { useState } from 'react'

export default function TrustStrip() {
  return (
    <section
      style={{
        background:  '#FFFFFF',
        borderTop:   '1px solid #F1F5F9',
        borderBottom:'1px solid #F1F5F9',
        padding:     '40px 24px',
      }}
    >
      <div
        style={{
          maxWidth:       900,
          margin:         '0 auto',
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          gap:            24,
        }}
      >

        {/* ── Headline ── */}
        <p
          style={{
            display:        'flex',
            alignItems:     'center',
            gap:            8,
            fontSize:       12,
            fontWeight:     700,
            letterSpacing:  '0.10em',
            textTransform:  'uppercase',
            color:          '#9CA3AF',
            margin:         0,
          }}
        >
          <span style={{ fontSize: 16 }}>⭐</span>
          Trusted by 500+ Businesses Across India
        </p>

        {/* ── Logo pills ── */}
        <div
          style={{
            display:        'flex',
            flexWrap:       'wrap',
            justifyContent: 'center',
            alignItems:     'center',
            gap:            16,
          }}
        >
          {LOGOS.map((name) => (
            <LogoPill key={name} name={name} />
          ))}
        </div>

        {/* ── Star rating ── */}
        <div
          style={{
            display:     'flex',
            alignItems:  'center',
            gap:         8,
            fontSize:    14,
            color:       '#6B7280',
          }}
        >
          {/* Stars */}
          <span style={{ display: 'flex', gap: 2 }}>
            {[1,2,3,4,5].map(i => (
              <span key={i} style={{ color: '#F59E0B', fontSize: 18 }}>★</span>
            ))}
          </span>

          {/* Text */}
          <span>
            <strong style={{ color: '#374151', fontWeight: 700 }}>4.8/5</strong>
            {' '}from 500+ verified reviews
          </span>
        </div>

      </div>
    </section>
  )
}