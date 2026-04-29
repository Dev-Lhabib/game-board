import { useState } from 'react'
import { useStore, ProjectStatus } from '../store/useStore'
import { Btn, Label, Input, Modal, PageHeader, Tag } from '../components/UI'

const STATUSES: { key: ProjectStatus; label: string; color: string }[] = [
  { key: 'todo',        label: 'To Do',      color: '#6b6456' },
  { key: 'in-progress', label: 'In Progress', color: '#c8861a' },
  { key: 'done',        label: 'Done',        color: '#2d7a4f' },
]

function isDeadlineSoon(d: string) {
  if (!d) return false
  return (new Date(d).getTime() - Date.now()) < 7 * 24 * 60 * 60 * 1000
}

export default function Projects() {
  const { projects, tasks, addProject, updateProject, deleteProject } = useStore()
  const [modal, setModal] = useState(false)
  const [name, setName]     = useState('')
  const [desc, setDesc]     = useState('')
  const [deadline, setDl]   = useState('')

  function submit() {
    if (!name.trim()) return
    addProject({ name: name.trim(), desc, status: 'todo', deadline })
    setName(''); setDesc(''); setDl('')
    setModal(false)
  }

  return (
    <div style={{ padding: '24px 28px', animation: 'fadeIn .2s ease' }}>
      <PageHeader title="Projects" action={<Btn primary onClick={() => setModal(true)}>+ New Project</Btn>} />

      {/* Kanban */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
        {STATUSES.map(col => {
          const colProjects = projects.filter(p => p.status === col.key)
          return (
            <div key={col.key} style={{
              background: 'var(--bg1)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius)', padding: 12,
            }}>
              {/* Column header */}
              <div style={{
                fontSize: 10, color: 'var(--text3)', letterSpacing: '1px',
                textTransform: 'uppercase', marginBottom: 12,
                display: 'flex', alignItems: 'center', gap: 6,
              }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: col.color }} />
                {col.label} · {colProjects.length}
              </div>

              {/* Project cards */}
              {colProjects.map(p => {
                const projTasks = tasks.filter(t => t.projectId === p.id)
                const openTasks = projTasks.filter(t => t.status !== 'done').length
                return (
                  <div key={p.id} style={{
                    background: 'var(--bg2)', border: '1px solid var(--border)',
                    borderRadius: 'var(--radius)', padding: '10px 12px',
                    marginBottom: 8, cursor: 'pointer',
                    transition: 'border-color .15s',
                  }}>
                    <div style={{ fontSize: 13, marginBottom: 4 }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 8 }}>{p.desc}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      {p.deadline && (
                        <span style={{ fontSize: 10, color: isDeadlineSoon(p.deadline) ? '#e07060' : 'var(--text3)' }}>
                          ⟶ {p.deadline}
                        </span>
                      )}
                      <Tag type="proj">{openTasks} tasks</Tag>
                    </div>
                    {/* Status change buttons */}
                    <div style={{ display: 'flex', gap: 4, marginTop: 8, flexWrap: 'wrap' }}>
                      {STATUSES.filter(s => s.key !== p.status).map(s => (
                        <button
                          key={s.key}
                          onClick={() => updateProject(p.id, { status: s.key })}
                          style={{
                            fontSize: 9, padding: '2px 6px', border: '1px solid var(--border2)',
                            background: 'transparent', color: s.color, borderRadius: 2,
                            cursor: 'pointer', letterSpacing: '.3px',
                          }}
                        >
                          → {s.label}
                        </button>
                      ))}
                      <button
                        onClick={() => deleteProject(p.id)}
                        style={{
                          fontSize: 9, padding: '2px 6px', border: '1px solid var(--border2)',
                          background: 'transparent', color: 'var(--text3)', borderRadius: 2,
                          cursor: 'pointer', marginLeft: 'auto',
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                )
              })}

              {colProjects.length === 0 && (
                <div style={{ fontSize: 11, color: 'var(--text3)', padding: '8px 0' }}>Empty</div>
              )}
            </div>
          )
        })}
      </div>

      {/* New project modal */}
      <Modal open={modal} onClose={() => setModal(false)} title="New Project">
        <Label>Name</Label>
        <Input value={name} onChange={setName} placeholder="Project name" style={{ marginBottom: 10 }} />
        <Label>Description</Label>
        <Input value={desc} onChange={setDesc} placeholder="Short description" style={{ marginBottom: 10 }} />
        <Label>Deadline</Label>
        <Input type="date" value={deadline} onChange={setDl} style={{ marginBottom: 16 }} />
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <Btn onClick={() => setModal(false)}>Cancel</Btn>
          <Btn primary onClick={submit}>Add Project</Btn>
        </div>
      </Modal>
    </div>
  )
}
