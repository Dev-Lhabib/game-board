import { useStore } from '../store/useStore'
import { Card, CardTitle, Grid2, Grid4, NotifBadge, ProgressBar, StatCard, Tag } from '../components/UI'

function todayStr() {
  return new Date().toISOString().split('T')[0]
}

export default function Dashboard() {
  const { tasks, habits, books, sessions, weekFocus, toggleTask, toggleHabitToday } = useStore()

  const today = todayStr()
  const todayTasks = tasks.filter(t => t.due === today)
  const doneCount  = todayTasks.filter(t => t.status === 'done').length
  const habDone    = habits.filter(h => h.doneToday).length
  const booksRead  = books.filter(b => b.status === 'done').length
  const focusToday = sessions.filter(s => s.startedAt.startsWith(today))
    .reduce((acc, s) => acc + s.durationMinutes, 0)
  const focusHours = Math.floor(focusToday / 60)
  const focusMins  = focusToday % 60

  const duePending = todayTasks.filter(t => t.status !== 'done').length
  const habPending = habits.filter(h => !h.doneToday).length

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const maxFocus = Math.max(...weekFocus, 0.1)

  const dateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <div style={{ padding: '24px 28px', animation: 'fadeIn .2s ease' }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
        marginBottom: 24, borderBottom: '1px solid var(--border)', paddingBottom: 16,
      }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 300 }}>Good morning.</h1>
        <span style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '.5px' }}>{dateStr}</span>
      </div>

      {(duePending > 0 || habPending > 0) && (
        <NotifBadge>
          {duePending > 0 && `${duePending} task${duePending > 1 ? 's' : ''} due today`}
          {duePending > 0 && habPending > 0 && ' · '}
          {habPending > 0 && `${habPending} habit${habPending > 1 ? 's' : ''} pending`}
        </NotifBadge>
      )}

      {/* Stats */}
      <Grid4>
        <StatCard label="Focus Today" value={focusHours > 0 ? `${focusHours}h ${focusMins}m` : `${focusMins}m`} />
        <StatCard label="Tasks Done" value={doneCount} unit={`/${todayTasks.length}`} />
        <StatCard label="Habits Done" value={habDone} unit={`/${habits.length}`} />
        <StatCard label="Books Read" value={booksRead} unit=" this yr" />
      </Grid4>

      {/* Tasks + Habits side by side */}
      <Grid2>
        <Card>
          <CardTitle>Today's Tasks</CardTitle>
          {todayTasks.length === 0 && (
            <div style={{ color: 'var(--text3)', fontSize: 12 }}>No tasks due today</div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {todayTasks.map(t => (
              <div
                key={t.id}
                onClick={() => toggleTask(t.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '10px 12px', background: 'var(--bg2)',
                  border: '1px solid var(--border)', borderRadius: 'var(--radius)',
                  cursor: 'pointer', opacity: t.status === 'done' ? .45 : 1,
                  transition: 'border-color .15s',
                }}
              >
                <div style={{
                  width: 14, height: 14, border: '1px solid var(--border2)',
                  borderRadius: 2, flexShrink: 0, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 9,
                  background: t.status === 'done' ? 'var(--amber)' : 'transparent',
                  borderColor: t.status === 'done' ? 'var(--amber)' : 'var(--border2)',
                  color: '#000',
                }}>
                  {t.status === 'done' ? '✓' : ''}
                </div>
                <div style={{
                  flex: 1, fontSize: 12,
                  textDecoration: t.status === 'done' ? 'line-through' : 'none',
                  color: t.status === 'done' ? 'var(--text3)' : 'var(--text1)',
                }}>
                  {t.title}
                </div>
                <Tag type={t.priority}>{t.priority}</Tag>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardTitle>Today's Habits</CardTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {habits.map(h => (
              <div
                key={h.id}
                onClick={() => toggleHabitToday(h.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '10px 12px', background: 'var(--bg2)',
                  border: '1px solid var(--border)', borderRadius: 'var(--radius)',
                  cursor: 'pointer', transition: 'all .15s',
                  opacity: h.doneToday ? .7 : 1,
                }}
              >
                <div style={{
                  width: 20, height: 20, borderRadius: '50%',
                  border: `1.5px solid ${h.doneToday ? 'var(--amber)' : 'var(--border2)'}`,
                  background: h.doneToday ? 'var(--amber)' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, color: '#000', flexShrink: 0, transition: 'all .2s',
                }}>
                  {h.doneToday ? '✓' : ''}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12 }}>{h.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--text3)' }}>{h.cat}</div>
                </div>
                <div style={{ fontSize: 10, color: 'var(--amber)', fontWeight: 500 }}>{h.streak}d</div>
              </div>
            ))}
          </div>
        </Card>
      </Grid2>

      {/* Weekly chart */}
      <Card>
        <CardTitle>Weekly Focus (hours)</CardTitle>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 80, marginTop: 8 }}>
          {weekFocus.map((h, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{
                width: '100%',
                height: `${Math.round((h / maxFocus) * 100)}%`,
                background: i === 6 ? 'var(--amber2)' : 'var(--amber)',
                opacity: i === 6 ? 1 : .6,
                borderRadius: '2px 2px 0 0', minHeight: 2,
              }} />
              <div style={{ fontSize: 9, color: 'var(--text3)' }}>{days[i]}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
