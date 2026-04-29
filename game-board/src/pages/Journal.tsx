import { useState, useEffect } from 'react'
import { useStore } from '../store/useStore'
import { Btn, Grid2, Label, PageHeader, SectionTitle } from '../components/UI'

function todayStr() {
  return new Date().toISOString().split('T')[0]
}

const PROMPTS = [
  'What is the one thing that would make today a win?',
  'What distraction am I most likely to face today?',
  'What am I grateful for this morning?',
  'What skill did I practice yesterday?',
  'Am I working on what truly matters?',
]

export default function Journal() {
  const { journal, saveJournalEntry } = useStore()
  const today = todayStr()
  const existing = journal[today]

  const [priorities, setPriorities] = useState(existing?.priorities ?? '')
  const [wins,       setWins]       = useState(existing?.wins ?? '')
  const [blockers,   setBlockers]   = useState(existing?.blockers ?? '')
  const [reflection, setReflection] = useState(existing?.reflection ?? '')
  const [tempt,      setTempt]      = useState(existing?.temptationLog ?? '')
  const [saved,      setSaved]      = useState(false)
  const [prompt]                    = useState(PROMPTS[Math.floor(Math.random() * PROMPTS.length)])

  // Load existing entry when date changes
  useEffect(() => {
    if (existing) {
      setPriorities(existing.priorities)
      setWins(existing.wins)
      setBlockers(existing.blockers)
      setReflection(existing.reflection)
      setTempt(existing.temptationLog)
    }
  }, [today])

  function save() {
    saveJournalEntry({ date: today, priorities, wins, blockers, reflection, temptationLog: tempt })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function clear() {
    setPriorities(''); setWins(''); setBlockers(''); setReflection(''); setTempt('')
  }

  const dateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  const areaStyle: React.CSSProperties = {
    background: 'var(--bg2)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: 14,
    width: '100%',
    color: 'var(--text1)',
    fontFamily: 'var(--font-serif)',
    fontSize: 15,
    lineHeight: 1.8,
    outline: 'none',
    resize: 'none',
  }

  // Past entries
  const pastEntries = Object.entries(journal)
    .filter(([d]) => d !== today)
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, 7)

  return (
    <div style={{ padding: '24px 28px', animation: 'fadeIn .2s ease' }}>
      <div style={{
        display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
        marginBottom: 24, borderBottom: '1px solid var(--border)', paddingBottom: 16,
      }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 300 }}>Daily Journal</h1>
        <span style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '.5px' }}>{dateStr}</span>
      </div>

      {/* Daily prompt */}
      <div style={{
        background: 'var(--bg2)', border: '1px solid var(--border2)',
        borderLeft: '3px solid var(--amber)', borderRadius: 'var(--radius)',
        padding: '10px 14px', marginBottom: 20, fontSize: 13,
        fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--text2)',
      }}>
        "{prompt}"
      </div>

      <Grid2>
        {/* Left column */}
        <div>
          <Label>Top 3 priorities today</Label>
          <textarea
            value={priorities}
            onChange={e => setPriorities(e.target.value)}
            placeholder={'1. \n2. \n3. '}
            style={{ ...areaStyle, minHeight: 90, marginBottom: 12 }}
          />

          <Label>Wins / what went well</Label>
          <textarea
            value={wins}
            onChange={e => setWins(e.target.value)}
            placeholder="I finished..."
            style={{ ...areaStyle, minHeight: 90, marginBottom: 12 }}
          />

          <Label>Blockers / what got in the way</Label>
          <textarea
            value={blockers}
            onChange={e => setBlockers(e.target.value)}
            placeholder="I was distracted by..."
            style={{ ...areaStyle, minHeight: 90, marginBottom: 12 }}
          />
        </div>

        {/* Right column */}
        <div>
          <Label>Free reflection</Label>
          <textarea
            value={reflection}
            onChange={e => setReflection(e.target.value)}
            placeholder="Today I noticed..."
            style={{ ...areaStyle, minHeight: 200, marginBottom: 12 }}
          />

          <Label>Temptation log (social media / AI use)</Label>
          <textarea
            value={tempt}
            onChange={e => setTempt(e.target.value)}
            placeholder="I almost opened... I used AI for..."
            style={{ ...areaStyle, minHeight: 90, marginBottom: 12 }}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 4 }}>
            <Btn onClick={clear}>Clear</Btn>
            <Btn primary onClick={save}>
              {saved ? 'Saved ✓' : 'Save Entry'}
            </Btn>
          </div>
        </div>
      </Grid2>

      {/* Past entries */}
      {pastEntries.length > 0 && (
        <>
          <SectionTitle>Past Entries</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {pastEntries.map(([date, entry]) => (
              <div key={date} style={{
                padding: '10px 14px', background: 'var(--bg2)',
                border: '1px solid var(--border)', borderRadius: 'var(--radius)',
                cursor: 'pointer',
              }}
                onClick={() => {
                  setPriorities(entry.priorities)
                  setWins(entry.wins)
                  setBlockers(entry.blockers)
                  setReflection(entry.reflection)
                  setTempt(entry.temptationLog)
                }}
              >
                <div style={{ fontSize: 11, color: 'var(--amber)', marginBottom: 4 }}>{date}</div>
                <div style={{
                  fontSize: 12, color: 'var(--text3)', fontFamily: 'var(--font-serif)',
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  {entry.reflection || entry.priorities || 'No content'}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
