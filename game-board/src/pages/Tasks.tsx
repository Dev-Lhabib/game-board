import { useState } from 'react'
import { useStore, Priority, TaskStatus } from '../store/useStore'
import { Btn, Label, Input, Modal, PageHeader, Select, Tag } from '../components/UI'

export default function Tasks() {
  const { tasks, projects, addTask, toggleTask, deleteTask } = useStore()

  const [modal, setModal]       = useState(false)
  const [title, setTitle]       = useState('')
  const [projId, setProjId]     = useState<string>('')
  const [priority, setPriority] = useState<Priority>('med')
  const [due, setDue]           = useState('')

  const [filterProj, setFilterProj]     = useState('')
  const [filterStatus, setFilterStatus] = useState('')

  let filtered = tasks
  if (filterProj)   filtered = filtered.filter(t => String(t.projectId) === filterProj)
  if (filterStatus) filtered = filtered.filter(t => t.status === filterStatus)

  function submit() {
    if (!title.trim()) return
    addTask({
      title: title.trim(),
      projectId: projId ? parseInt(projId) : null,
      priority,
      status: 'todo',
      due: due || new Date().toISOString().split('T')[0],
    })
    setTitle(''); setProjId(''); setPriority('med'); setDue('')
    setModal(false)
  }

  const projOptions = [
    { value: '', label: 'All projects' },
    ...projects.map(p => ({ value: String(p.id), label: p.name }))
  ]
  const statusOptions = [
    { value: '', label: 'All status' },
    { value: 'todo', label: 'Todo' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'done', label: 'Done' },
  ]

  return (
    <div style={{ padding: '24px 28px', animation: 'fadeIn .2s ease' }}>
      <PageHeader title="Tasks" action={<Btn primary onClick={() => setModal(true)}>+ Add Task</Btn>} />

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <Select value={filterProj} onChange={setFilterProj} options={projOptions} style={{ width: 180 }} />
        <Select value={filterStatus} onChange={setFilterStatus} options={statusOptions} style={{ width: 140 }} />
        <div style={{ fontSize: 11, color: 'var(--text3)', alignSelf: 'center', marginLeft: 8 }}>
          {filtered.length} task{filtered.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Task list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.length === 0 && (
          <div style={{ color: 'var(--text3)', fontSize: 12, padding: '12px 0' }}>No tasks found</div>
        )}
        {filtered.map(t => {
          const proj = projects.find(p => p.id === t.projectId)
          return (
            <div
              key={t.id}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 12px', background: 'var(--bg2)',
                border: '1px solid var(--border)', borderRadius: 'var(--radius)',
                cursor: 'pointer', opacity: t.status === 'done' ? .45 : 1,
                transition: 'border-color .15s',
              }}
            >
              <div
                onClick={() => toggleTask(t.id)}
                style={{
                  width: 14, height: 14, border: '1px solid var(--border2)',
                  borderRadius: 2, flexShrink: 0, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 9,
                  background: t.status === 'done' ? 'var(--amber)' : 'transparent',
                  borderColor: t.status === 'done' ? 'var(--amber)' : 'var(--border2)',
                  color: '#000',
                }}
              >
                {t.status === 'done' ? '✓' : ''}
              </div>
              <div
                onClick={() => toggleTask(t.id)}
                style={{
                  flex: 1, fontSize: 12,
                  textDecoration: t.status === 'done' ? 'line-through' : 'none',
                  color: t.status === 'done' ? 'var(--text3)' : 'var(--text1)',
                }}
              >
                {t.title}
              </div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <Tag type={t.priority}>{t.priority}</Tag>
                {proj && <Tag type="proj">{proj.name}</Tag>}
                <span style={{ fontSize: 10, color: 'var(--text3)' }}>{t.due}</span>
                <button
                  onClick={() => deleteTask(t.id)}
                  style={{
                    background: 'transparent', border: 'none', color: 'var(--text3)',
                    cursor: 'pointer', fontSize: 12, padding: '0 2px',
                  }}
                >✕</button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Modal */}
      <Modal open={modal} onClose={() => setModal(false)} title="New Task">
        <Label>Title</Label>
        <Input value={title} onChange={setTitle} placeholder="What needs to be done?" style={{ marginBottom: 10 }} />
        <Label>Project</Label>
        <Select
          value={projId}
          onChange={setProjId}
          options={[{ value: '', label: '— No project —' }, ...projects.map(p => ({ value: String(p.id), label: p.name }))]}
          style={{ width: '100%', marginBottom: 10 }}
        />
        <Label>Priority</Label>
        <Select
          value={priority}
          onChange={v => setPriority(v as Priority)}
          options={[
            { value: 'low', label: 'Low' },
            { value: 'med', label: 'Medium' },
            { value: 'high', label: 'High' },
            { value: 'urgent', label: 'Urgent' },
          ]}
          style={{ width: '100%', marginBottom: 10 }}
        />
        <Label>Due Date</Label>
        <Input type="date" value={due} onChange={setDue} style={{ marginBottom: 16 }} />
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <Btn onClick={() => setModal(false)}>Cancel</Btn>
          <Btn primary onClick={submit}>Add Task</Btn>
        </div>
      </Modal>
    </div>
  )
}
