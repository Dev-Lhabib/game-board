import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Projects  from './pages/Projects'
import Tasks     from './pages/Tasks'
import Habits    from './pages/Habits'
import Focus     from './pages/Focus'
import Books     from './pages/Books'
import Skills    from './pages/Skills'
import Journal   from './pages/Journal'

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
        <Sidebar />
        <main style={{ flex: 1, overflowY: 'auto', background: 'var(--bg0)' }}>
          <Routes>
            <Route path="/"        element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/tasks"    element={<Tasks />} />
            <Route path="/habits"   element={<Habits />} />
            <Route path="/focus"    element={<Focus />} />
            <Route path="/books"    element={<Books />} />
            <Route path="/skills"   element={<Skills />} />
            <Route path="/journal"  element={<Journal />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
