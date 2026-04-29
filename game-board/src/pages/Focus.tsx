import { useState, useEffect, useRef } from 'react'
import { useStore } from '../store/useStore'
import { Card, CardTitle, Grid2, PageHeader, ProgressBar, Select } from '../components/UI'

type Phase = 'work' | 'break'

export default function Focus() {
  const { tasks, sessions, addSession } = useStore()

  const [seconds, setSeconds]       = useState(25 * 60)
  const [total, setTotal]           = useState(25 * 60)
  const [running, setRunning]       = useState(false)
  const [phase, setPhase]           = useState<Phase>('work')
  const [taskId, setTaskId]         = useState<string>('')
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  function start() {
    setRunning(true)
    intervalRef.current = setInterval(() => {
      setSeconds(s => {
        if (s <= 1) {
          clearInterval(intervalRef.current!)
          setRunning(false)
          // Log session
          const sel = tasks.find(t => String(t.id) === taskId)
          addSession({
            taskId: sel?.id ?? null,
            taskName: sel?.title ?? 'Free session',
            durationMinutes: Math.round(total / 60),
            startedAt: new Date().toISOString(),
            notes: '',
          })
          // Flip phase
          if (phase === 'work') {
            setPhase('break')
            const next = 5 * 60
            setSeconds(next); setTotal(next)
          } else {
            setPhase('work')
            const next = 25 * 60
            setSeconds(next); setTotal(next)
          }
          return 0
        }
        return s - 1
      })
    }, 1000)
  }

  function pause() {
    clearInterval(intervalRef.current!); setRunning(false)
  }

  function reset() {
    clearInterval(intervalRef.current!); setRunning(false)
    const next = 25 * 60; setSeconds(next); setTotal(next); setPhase('work')
  }

  function adjust(mins: number) {
    if (running) return
    const next = Math.max(60, seconds + mins * 60)
    setSeconds(next); setTotal(next)
  }

  useEffect(() => () => clearInterval(intervalRef.current!), [])

  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  const pct = Math.round((seconds / total) * 100)

  const taskOptions = [
    { value: '', label: '— select task —' },
    ...tasks.filter(t => t.status !== 'done').map(t => ({ value: String(t.id), label: t.title }))
  ]

  return (
    <div style={{ padding: '24px 28px', animation: 'fadeIn .2s ease' }}>
      <PageHeader title="Focus Session" />

      <Grid2>
        {/* Timer */}
        <Card style={{ textAlign: 'center' }}>
          <CardTitle>{phase === 'work' ? 'Work Session' : 'Break Time'}</CardTitle>

          <div style={{
            fontFamily: 'var(--font-serif)', fontSize: 64, fontWeight: 300,
            color: phase === 'work' ? 'var(--amber2)' : 'var(--green)',
            letterSpacing: 2, padding: '16px 0 4px',
            transition: 'color .3s',
          }}>
            {String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}
          </div>

          <div style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 20 }}>
            {phase === 'work' ? 'Stay focused' : 'Take a breath'}
          </div>

          <div style={{ marginBottom: 16 }}>
            <Select
              value={taskId}
              onChange={setTaskId}
              options={taskOptions}
              style={{ maxWidth: 280, margin: '0 auto' }}
            />
          </div>

          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 16 }}>
            <button onClick={() => adjust(-5)} style={adjStyle}>−5m</button>
            <button
              onClick={running ? pause : start}
              style={{
                ...adjStyle,
                background: running ? 'transparent' : 'var(--amber)',
                borderColor: 'var(--amber)',
                color: running ? 'var(--amber)' : '#0e0d0b',
                fontWeight: 500, minWidth: 80,
              }}
            >
              {running ? 'Pause' : seconds === total ? 'Start' : 'Resume'}
            </button>
            <button onClick={reset} style={adjStyle}>Reset</button>
            <button onClick={() => adjust(5)} style={adjStyle}>+5m</button>
          </div>

          <div style={{ padding: '0 16px' }}>
            <ProgressBar pct={pct} color={phase === 'work' ? 'var(--amber)' : 'var(--green)'} />
          </div>
        </Card>

        {/* Session log */}
        <Card>
          <CardTitle>Session Log</CardTitle>
          {sessions.length === 0 && (
            <div style={{ fontSize: 12, color: 'var(--text3)' }}>No sessions yet — start a timer!</div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {sessions.slice(0, 8).map(session => {
              const time = new Date(session.startedAt).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })
              return (
                <div key={session.id} style={{
                  padding: '8px 10px', background: 'var(--bg2)',
                  border: '1px solid var(--border)', borderRadius: 'var(--radius)',
                }}>
                  <div style={{ fontSize: 11, color: 'var(--text1)' }}>{session.taskName}</div>
                  <div style={{ fontSize: 10, color: 'var(--text3)', marginTop: 2 }}>
                    {time} · {session.durationMinutes}min
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </Grid2>
    </div>
  )
}

const adjStyle: React.CSSProperties = {
  padding: '8px 12px',
  border: '1px solid var(--border2)',
  background: 'var(--bg2)',
  color: 'var(--text2)',
  borderRadius: 'var(--radius)',
  cursor: 'pointer',
  fontFamily: 'var(--font-mono)',
  fontSize: 11,
}
