import React from 'react'

// ===== LAYOUT =====
export const Card = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{
    background: 'var(--bg1)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '16px',
    ...style,
  }}>
    {children}
  </div>
)

export const CardTitle = ({ children }: { children: React.ReactNode }) => (
  <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 12 }}>
    {children}
  </div>
)

export const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <div style={{
    fontSize: 10, color: 'var(--text3)', letterSpacing: '1px', textTransform: 'uppercase',
    margin: '20px 0 10px', display: 'flex', alignItems: 'center', gap: 8,
  }}>
    {children}
    <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
  </div>
)

export const Grid2 = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20, ...style }}>
    {children}
  </div>
)

export const Grid3 = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 20 }}>
    {children}
  </div>
)

export const Grid4 = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 12, marginBottom: 20 }}>
    {children}
  </div>
)

// ===== STAT CARD =====
export const StatCard = ({ label, value, unit }: { label: string; value: string | number; unit?: string }) => (
  <Card>
    <CardTitle>{label}</CardTitle>
    <div style={{ fontFamily: 'var(--font-serif)', fontSize: 32, fontWeight: 300 }}>
      {value}
      {unit && <span style={{ fontSize: 11, color: 'var(--text3)' }}>{unit}</span>}
    </div>
  </Card>
)

// ===== PROGRESS BAR =====
export const ProgressBar = ({ pct, color = 'var(--amber)' }: { pct: number; color?: string }) => (
  <div style={{ height: 3, background: 'var(--bg3)', borderRadius: 2, overflow: 'hidden' }}>
    <div style={{ height: '100%', width: `${Math.min(pct, 100)}%`, background: color, borderRadius: 2, transition: 'width .3s' }} />
  </div>
)

// ===== TAG / BADGE =====
const tagStyles: Record<string, React.CSSProperties> = {
  urgent: { background: '#3d1a14', color: '#e07060' },
  high:   { background: '#3d1a14', color: '#e07060' },
  med:    { background: '#2a2510', color: '#c8a040' },
  low:    { background: '#0e2218', color: '#50a070' },
  proj:   { background: '#14181e', color: '#5090c0' },
  done:   { background: '#1a2a1a', color: '#5aaa5a' },
  reading:{ background: '#1a2a1a', color: '#5aaa5a' },
  queue:  { background: '#1a1a2a', color: '#5a7aaa' },
  green:  { background: '#1a2a1a', color: '#5aaa5a' },
  amber:  { background: '#2a2510', color: '#c8a040' },
}

export const Tag = ({ type, children }: { type: keyof typeof tagStyles; children: React.ReactNode }) => (
  <span style={{
    fontSize: 9, padding: '2px 6px', borderRadius: 2,
    letterSpacing: '.5px', textTransform: 'uppercase',
    ...tagStyles[type],
  }}>
    {children}
  </span>
)

// ===== BUTTONS =====
export const Btn = ({ children, onClick, primary, style }: {
  children: React.ReactNode
  onClick?: () => void
  primary?: boolean
  style?: React.CSSProperties
}) => (
  <button
    onClick={onClick}
    style={{
      padding: '8px 14px',
      border: `1px solid ${primary ? 'var(--amber)' : 'var(--border2)'}`,
      background: primary ? 'var(--amber)' : 'var(--bg2)',
      color: primary ? '#0e0d0b' : 'var(--text2)',
      borderRadius: 'var(--radius)',
      cursor: 'pointer',
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      letterSpacing: '.3px',
      fontWeight: primary ? 500 : 400,
      transition: 'all .15s',
      ...style,
    }}
    onMouseEnter={e => {
      if (!primary) {
        (e.target as HTMLElement).style.borderColor = 'var(--amber)'
        ;(e.target as HTMLElement).style.color = 'var(--amber)'
      } else {
        (e.target as HTMLElement).style.background = 'var(--amber2)'
      }
    }}
    onMouseLeave={e => {
      if (!primary) {
        (e.target as HTMLElement).style.borderColor = 'var(--border2)'
        ;(e.target as HTMLElement).style.color = 'var(--text2)'
      } else {
        (e.target as HTMLElement).style.background = 'var(--amber)'
      }
    }}
  >
    {children}
  </button>
)

// ===== INPUT =====
export const Input = ({ value, onChange, placeholder, type = 'text', style }: {
  value: string | number
  onChange: (v: string) => void
  placeholder?: string
  type?: string
  style?: React.CSSProperties
}) => (
  <input
    type={type}
    value={value}
    onChange={e => onChange(e.target.value)}
    placeholder={placeholder}
    style={{
      background: 'var(--bg2)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '8px 10px',
      color: 'var(--text1)',
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      width: '100%',
      outline: 'none',
      ...style,
    }}
  />
)

export const Select = ({ value, onChange, options, style }: {
  value: string | number
  onChange: (v: string) => void
  options: { value: string | number; label: string }[]
  style?: React.CSSProperties
}) => (
  <select
    value={value}
    onChange={e => onChange(e.target.value)}
    style={{
      background: 'var(--bg2)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '8px 10px',
      color: 'var(--text1)',
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      outline: 'none',
      cursor: 'pointer',
      ...style,
    }}
  >
    {options.map(o => (
      <option key={o.value} value={o.value} style={{ background: 'var(--bg1)' }}>{o.label}</option>
    ))}
  </select>
)

// ===== MODAL =====
export const Modal = ({ open, onClose, title, children }: {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}) => {
  if (!open) return null
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,.7)',
        zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--bg1)', border: '1px solid var(--border2)',
          borderRadius: 'var(--radius)', padding: 24, width: 400, maxWidth: '90vw',
        }}
      >
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, marginBottom: 16 }}>{title}</div>
        {children}
      </div>
    </div>
  )
}

export const Label = ({ children }: { children: React.ReactNode }) => (
  <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '.8px', textTransform: 'uppercase', marginBottom: 4 }}>
    {children}
  </div>
)

export const PageHeader = ({ title, action }: { title: string; action?: React.ReactNode }) => (
  <div style={{
    display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
    marginBottom: 24, borderBottom: '1px solid var(--border)', paddingBottom: 16,
  }}>
    <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 300 }}>{title}</h1>
    {action}
  </div>
)

export const NotifBadge = ({ children }: { children: React.ReactNode }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: 6,
    background: 'var(--bg2)', border: '1px solid var(--border2)',
    borderRadius: 20, padding: '4px 10px', fontSize: 11, color: 'var(--text2)', marginBottom: 16,
  }}>
    <div style={{
      width: 5, height: 5, borderRadius: '50%', background: 'var(--amber2)',
      animation: 'pulse 2s infinite',
    }} />
    {children}
  </div>
)
