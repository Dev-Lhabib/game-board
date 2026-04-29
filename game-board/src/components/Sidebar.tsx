import { NavLink } from 'react-router-dom'
import { useStore } from '../store/useStore'

const NAV = [
  { to: '/',        label: 'Dashboard', icon: '◈' },
  { to: '/projects',label: 'Projects',  icon: '◫' },
  { to: '/tasks',   label: 'Tasks',     icon: '◻' },
  { to: '/habits',  label: 'Habits',    icon: '◑' },
  { to: '/focus',   label: 'Focus',     icon: '◎' },
  { to: '/books',   label: 'Books',     icon: '◳' },
  { to: '/skills',  label: 'Skills',    icon: '◈' },
  { to: '/journal', label: 'Journal',   icon: '◱' },
]

export default function Sidebar() {
  const streak = useStore(s => s.streak)

  return (
    <aside style={{
      width: 200, minWidth: 200,
      background: 'var(--bg1)',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 16px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 600, color: 'var(--amber2)', letterSpacing: '.5px' }}>
          FocusOS
        </div>
        <div style={{ fontSize: 10, color: 'var(--text3)', marginTop: 2, letterSpacing: '1px', textTransform: 'uppercase' }}>
          Personal System
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 0' }}>
        {NAV.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '9px 16px', cursor: 'pointer',
              color: isActive ? 'var(--amber2)' : 'var(--text2)',
              background: isActive ? 'var(--bg2)' : 'transparent',
              borderLeft: `2px solid ${isActive ? 'var(--amber)' : 'transparent'}`,
              fontSize: 12, letterSpacing: '.3px',
              textDecoration: 'none',
              transition: 'all .15s',
            })}
          >
            <span style={{ fontSize: 14, width: 16, textAlign: 'center' }}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Streak */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
        <div style={{
          background: 'var(--bg2)', border: '1px solid var(--border2)',
          borderRadius: 'var(--radius)', padding: 10, textAlign: 'center',
        }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 600, color: 'var(--amber2)' }}>
            {streak}
          </div>
          <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '.8px', textTransform: 'uppercase' }}>
            day streak
          </div>
        </div>
      </div>
    </aside>
  )
}
