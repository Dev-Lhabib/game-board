import { useState } from 'react'
import { useStore, BookStatus } from '../store/useStore'
import { Btn, Grid3, Label, Input, Modal, PageHeader, ProgressBar, SectionTitle, Select, StatCard } from '../components/UI'

const STATUS_LABELS: Record<BookStatus, string> = {
  queue: 'In Queue',
  reading: 'Reading',
  done: 'Finished',
}

const STATUS_STYLES: Record<BookStatus, React.CSSProperties> = {
  done:    { background: '#2a2a1a', color: '#aaaa5a', fontSize: 10, padding: '2px 8px', borderRadius: 2, letterSpacing: '.5px', textTransform: 'uppercase', display: 'inline-block', marginTop: 6 },
  reading: { background: '#1a2a1a', color: '#5aaa5a', fontSize: 10, padding: '2px 8px', borderRadius: 2, letterSpacing: '.5px', textTransform: 'uppercase', display: 'inline-block', marginTop: 6 },
  queue:   { background: '#1a1a2a', color: '#5a7aaa', fontSize: 10, padding: '2px 8px', borderRadius: 2, letterSpacing: '.5px', textTransform: 'uppercase', display: 'inline-block', marginTop: 6 },
}

export default function Books() {
  const { books, addBook, updateBook, deleteBook } = useStore()

  const [modal, setModal]     = useState(false)
  const [title, setTitle]     = useState('')
  const [author, setAuthor]   = useState('')
  const [pages, setPages]     = useState('')
  const [status, setStatus]   = useState<BookStatus>('queue')

  function submit() {
    if (!title.trim()) return
    addBook({ title: title.trim(), author, pages: parseInt(pages) || 200, pagesRead: 0, status, color: '' })
    setTitle(''); setAuthor(''); setPages(''); setStatus('queue')
    setModal(false)
  }

  const done    = books.filter(b => b.status === 'done').length
  const reading = books.filter(b => b.status === 'reading').length
  const queue   = books.filter(b => b.status === 'queue').length

  return (
    <div style={{ padding: '24px 28px', animation: 'fadeIn .2s ease' }}>
      <PageHeader title="Reading" action={<Btn primary onClick={() => setModal(true)}>+ Add Book</Btn>} />

      <Grid3>
        <StatCard label="Read This Year" value={done} />
        <StatCard label="Currently Reading" value={reading} />
        <StatCard label="In Queue" value={queue} />
      </Grid3>

      <SectionTitle>Library</SectionTitle>

      {books.map(b => {
        const pct = Math.round((b.pagesRead / b.pages) * 100)
        return (
          <div key={b.id} style={{
            display: 'flex', gap: 12, padding: 12,
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius)', marginBottom: 8,
          }}>
            {/* Spine */}
            <div style={{ width: 6, borderRadius: 3, flexShrink: 0, background: b.color }} />
            {/* Info */}
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 15, fontWeight: 400 }}>{b.title}</div>
              <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 1 }}>{b.author}</div>
              <div style={{ marginTop: 8 }}>
                <ProgressBar pct={pct} color={b.color} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
                <span style={STATUS_STYLES[b.status]}>{STATUS_LABELS[b.status]}</span>
                <span style={{ fontSize: 10, color: 'var(--text3)' }}>{b.pagesRead}/{b.pages} pages</span>
              </div>

              {/* Update pages read if reading */}
              {b.status === 'reading' && (
                <div style={{ marginTop: 8, display: 'flex', gap: 6, alignItems: 'center' }}>
                  <input
                    type="range"
                    min={0} max={b.pages}
                    value={b.pagesRead}
                    onChange={e => updateBook(b.id, { pagesRead: parseInt(e.target.value) })}
                    style={{ flex: 1, accentColor: b.color }}
                  />
                </div>
              )}
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' }}>
              {b.status !== 'done' && (
                <button
                  onClick={() => updateBook(b.id, { status: 'done', pagesRead: b.pages })}
                  style={{ fontSize: 9, padding: '2px 6px', border: '1px solid var(--border2)', background: 'transparent', color: '#5aaa5a', borderRadius: 2, cursor: 'pointer' }}
                >
                  Mark done
                </button>
              )}
              {b.status === 'queue' && (
                <button
                  onClick={() => updateBook(b.id, { status: 'reading' })}
                  style={{ fontSize: 9, padding: '2px 6px', border: '1px solid var(--border2)', background: 'transparent', color: '#5a7aaa', borderRadius: 2, cursor: 'pointer' }}
                >
                  Start reading
                </button>
              )}
              <button
                onClick={() => deleteBook(b.id)}
                style={{ fontSize: 10, padding: '2px 4px', border: 'none', background: 'transparent', color: 'var(--text3)', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>
          </div>
        )
      })}

      {/* Modal */}
      <Modal open={modal} onClose={() => setModal(false)} title="Add Book">
        <Label>Title</Label>
        <Input value={title} onChange={setTitle} placeholder="Book title" style={{ marginBottom: 10 }} />
        <Label>Author</Label>
        <Input value={author} onChange={setAuthor} placeholder="Author name" style={{ marginBottom: 10 }} />
        <Label>Pages</Label>
        <Input type="number" value={pages} onChange={setPages} placeholder="350" style={{ marginBottom: 10 }} />
        <Label>Status</Label>
        <Select
          value={status}
          onChange={v => setStatus(v as BookStatus)}
          options={[
            { value: 'queue', label: 'In Queue' },
            { value: 'reading', label: 'Reading' },
            { value: 'done', label: 'Finished' },
          ]}
          style={{ width: '100%', marginBottom: 16 }}
        />
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <Btn onClick={() => setModal(false)}>Cancel</Btn>
          <Btn primary onClick={submit}>Add Book</Btn>
        </div>
      </Modal>
    </div>
  )
}
