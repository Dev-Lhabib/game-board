import { useState } from 'react'
import { useStore, SkillCat } from '../store/useStore'
import { Btn, Label, Input, Modal, PageHeader, ProgressBar, Select, SectionTitle } from '../components/UI'

const CAT_COLORS: Record<SkillCat, string> = {
  technical:  'var(--amber)',
  language:   '#2471a3',
  'soft-skill': '#2d7a4f',
  creative:   '#8b4513',
  fitness:    '#c0392b',
}

export default function Skills() {
  const { skills, addSkill, logSkillHours, deleteSkill } = useStore()

  const [modal, setModal]       = useState(false)
  const [logModal, setLogModal] = useState<number | null>(null)
  const [name, setName]         = useState('')
  const [cat, setCat]           = useState<SkillCat>('technical')
  const [target, setTarget]     = useState('100')
  const [logHours, setLogHours] = useState('1')

  function submit() {
    if (!name.trim()) return
    addSkill({ name: name.trim(), cat, targetHours: parseInt(target) || 100, loggedHours: 0 })
    setName(''); setCat('technical'); setTarget('100')
    setModal(false)
  }

  function submitLog() {
    if (logModal === null) return
    logSkillHours(logModal, parseFloat(logHours) || 0)
    setLogHours('1')
    setLogModal(null)
  }

  const totalHours = skills.reduce((a, s) => a + s.loggedHours, 0)

  return (
    <div style={{ padding: '24px 28px', animation: 'fadeIn .2s ease' }}>
      <PageHeader title="Skills" action={<Btn primary onClick={() => setModal(true)}>+ Add Skill</Btn>} />

      {/* Summary */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 24,
      }}>
        {[
          { label: 'Total Skills', value: skills.length },
          { label: 'Total Hours Logged', value: `${Math.round(totalHours)}h` },
          { label: 'Avg Progress', value: skills.length ? `${Math.round(skills.reduce((a, s) => a + (s.loggedHours / s.targetHours), 0) / skills.length * 100)}%` : '0%' },
        ].map(stat => (
          <div key={stat.label} style={{
            background: 'var(--bg1)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius)', padding: 16,
          }}>
            <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 8 }}>
              {stat.label}
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 300 }}>{stat.value}</div>
          </div>
        ))}
      </div>

      <SectionTitle>Skill Progress</SectionTitle>

      {skills.length === 0 && (
        <div style={{ color: 'var(--text3)', fontSize: 12 }}>No skills yet. Start tracking your growth!</div>
      )}

      {skills.map(s => {
        const pct = Math.min(Math.round((s.loggedHours / s.targetHours) * 100), 100)
        const color = CAT_COLORS[s.cat]
        return (
          <div key={s.id} style={{
            padding: '14px 16px', background: 'var(--bg2)',
            border: '1px solid var(--border)', borderRadius: 'var(--radius)', marginBottom: 10,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <div>
                <div style={{ fontSize: 14, color: 'var(--text1)' }}>{s.name}</div>
                <div style={{
                  fontSize: 9, marginTop: 2, letterSpacing: '.8px', textTransform: 'uppercase',
                  color,
                }}>{s.cat}</div>
              </div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: color, fontWeight: 500 }}>
                  {Math.round(s.loggedHours)}h
                </span>
                <span style={{ fontSize: 11, color: 'var(--text3)' }}>/ {s.targetHours}h</span>
                <button
                  onClick={() => setLogModal(s.id)}
                  style={{
                    padding: '3px 8px', fontSize: 10,
                    border: '1px solid var(--border2)', background: 'var(--bg3)',
                    color: 'var(--text2)', borderRadius: 'var(--radius)', cursor: 'pointer',
                    marginLeft: 4,
                  }}
                >
                  + Log
                </button>
                <button
                  onClick={() => deleteSkill(s.id)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: 12 }}
                >✕</button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ flex: 1 }}>
                <ProgressBar pct={pct} color={color} />
              </div>
              <span style={{ fontSize: 10, color: 'var(--text3)', minWidth: 30 }}>{pct}%</span>
            </div>

            {pct >= 100 && (
              <div style={{
                marginTop: 8, fontSize: 10, color: '#c8a040',
                letterSpacing: '.5px', textTransform: 'uppercase',
              }}>
                ✓ Target reached
              </div>
            )}
          </div>
        )
      })}

      {/* Add skill modal */}
      <Modal open={modal} onClose={() => setModal(false)} title="Add Skill">
        <Label>Skill Name</Label>
        <Input value={name} onChange={setName} placeholder="e.g. TypeScript" style={{ marginBottom: 10 }} />
        <Label>Category</Label>
        <Select
          value={cat}
          onChange={v => setCat(v as SkillCat)}
          options={[
            { value: 'technical',   label: 'Technical' },
            { value: 'language',    label: 'Language' },
            { value: 'soft-skill',  label: 'Soft Skill' },
            { value: 'creative',    label: 'Creative' },
            { value: 'fitness',     label: 'Fitness' },
          ]}
          style={{ width: '100%', marginBottom: 10 }}
        />
        <Label>Target Hours</Label>
        <Input type="number" value={target} onChange={setTarget} placeholder="100" style={{ marginBottom: 16 }} />
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <Btn onClick={() => setModal(false)}>Cancel</Btn>
          <Btn primary onClick={submit}>Add Skill</Btn>
        </div>
      </Modal>

      {/* Log hours modal */}
      <Modal open={logModal !== null} onClose={() => setLogModal(null)} title={`Log Hours — ${skills.find(s => s.id === logModal)?.name ?? ''}`}>
        <Label>Hours Practiced</Label>
        <Input type="number" value={logHours} onChange={setLogHours} placeholder="1.5" style={{ marginBottom: 16 }} />
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <Btn onClick={() => setLogModal(null)}>Cancel</Btn>
          <Btn primary onClick={submitLog}>Log</Btn>
        </div>
      </Modal>
    </div>
  )
}
