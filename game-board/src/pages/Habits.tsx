import { useState } from 'react'
import { useStore, HabitCat } from '../store/useStore'
import { Btn, Card, CardTitle, Grid2, Label, Input, Modal, PageHeader, ProgressBar, Select, SectionTitle } from '../components/UI'

export default function Habits() {
  const { habits, addHabit, toggleHabitToday, deleteHabit } = useStore()

  const [modal, setModal] = useState(false)
  const [name, setName]   = useState('')
  const [cat, setCat]     = useState<HabitCat>('reading')

  function submit() {
    if (!name.trim()) return
    addHabit({ name: name.trim(), cat })
    setName(''); setCat('reading')
    setModal(false)
  }

  // Fake heatmap data (in real app: pull from habit_logs)
  const heatmapData = Array.from({ length: 84 }, (_, i) => {
    const r = Math.random()
    if (r < .3) return 0
    if (r < .5) return 1
    if (r < .7) return 2
    if (r < .85) return 3
    return 4
  })

  const hmColors = ['var(--bg3)', '#3d2d0a', '#7a5512', '#b87d18', 'var(--amber2)']

  return (
    <div style={{ padding: '24px 28px', animation: 'fadeIn .2s ease' }}>
      <PageHeader title="Habits" action={<Btn primary onClick={() => setModal(true)}>+ Add Habit</Btn>} />

      <Grid2>
        {/* Today's checklist */}
        <div>
          <SectionTitle>Today</SectionTitle>
          {habits.map(h => (
            <div
              key={h.id}
              onClick={() => toggleHabitToday(h.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px', background: 'var(--bg2)',
                border: '1px solid var(--border)', borderRadius: 'var(--radius)',
                cursor: 'pointer', marginBottom: 8, transition: 'all .15s',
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
          {habits.length === 0 && (
            <div style={{ fontSize: 12, color: 'var(--text3)' }}>No habits yet. Add one!</div>
          )}
        </div>

        {/* Heatmap */}
        <div>
          <SectionTitle>This Quarter</SectionTitle>
          <Card>
            <CardTitle>Activity Heatmap</CardTitle>
            <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
              {heatmapData.map((level, i) => (
                <div
                  key={i}
                  title={`Day ${i + 1} — ${level} habits`}
                  style={{
                    width: 12, height: 12, borderRadius: 1,
                    background: hmColors[level],
                  }}
                />
              ))}
            </div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginTop: 12 }}>
              <span style={{ fontSize: 9, color: 'var(--text3)' }}>Less</span>
              {hmColors.map((c, i) => (
                <div key={i} style={{ width: 10, height: 10, borderRadius: 1, background: c }} />
              ))}
              <span style={{ fontSize: 9, color: 'var(--text3)' }}>More</span>
            </div>
          </Card>
        </div>
      </Grid2>

      {/* All habits with streaks */}
      <SectionTitle>All Habits</SectionTitle>
      {habits.map(h => {
        const pct = Math.round((h.streak / 30) * 100)
        return (
          <div key={h.id} style={{
            padding: 12, background: 'var(--bg2)',
            border: '1px solid var(--border)', borderRadius: 'var(--radius)', marginBottom: 8,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontSize: 13 }}>{h.name}</span>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '.5px' }}>{h.cat}</span>
                <button
                  onClick={() => deleteHabit(h.id)}
                  style={{
                    background: 'transparent', border: 'none',
                    color: 'var(--text3)', cursor: 'pointer', fontSize: 12,
                  }}
                >✕</button>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ flex: 1 }}>
                <ProgressBar pct={Math.min(pct, 100)} />
              </div>
              <span style={{ fontSize: 11, color: 'var(--amber)', fontWeight: 500 }}>{h.streak} days</span>
            </div>
          </div>
        )
      })}

      {/* Modal */}
      <Modal open={modal} onClose={() => setModal(false)} title="New Habit">
        <Label>Habit Name</Label>
        <Input value={name} onChange={setName} placeholder="e.g. Read 30 minutes" style={{ marginBottom: 10 }} />
        <Label>Category</Label>
        <Select
          value={cat}
          onChange={v => setCat(v as HabitCat)}
          options={[
            { value: 'reading', label: 'Reading' },
            { value: 'health', label: 'Health' },
            { value: 'professional', label: 'Professional' },
            { value: 'personal', label: 'Personal' },
            { value: 'no-bad', label: 'No Bad Habit' },
          ]}
          style={{ width: '100%', marginBottom: 16 }}
        />
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <Btn onClick={() => setModal(false)}>Cancel</Btn>
          <Btn primary onClick={submit}>Add Habit</Btn>
        </div>
      </Modal>
    </div>
  )
}
