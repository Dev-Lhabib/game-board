import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// ===== TYPES =====
export type Priority = 'low' | 'med' | 'high' | 'urgent'
export type TaskStatus = 'todo' | 'in-progress' | 'done'
export type ProjectStatus = 'todo' | 'in-progress' | 'done'
export type BookStatus = 'queue' | 'reading' | 'done'
export type HabitCat = 'reading' | 'health' | 'professional' | 'personal' | 'no-bad'
export type SkillCat = 'technical' | 'language' | 'soft-skill' | 'creative' | 'fitness'

export interface Project {
  id: number
  name: string
  desc: string
  status: ProjectStatus
  deadline: string
  createdAt: string
}

export interface Task {
  id: number
  title: string
  projectId: number | null
  priority: Priority
  status: TaskStatus
  due: string
  createdAt: string
}

export interface Habit {
  id: number
  name: string
  cat: HabitCat
  streak: number
  doneToday: boolean
  lastLoggedDate: string
}

export interface FocusSession {
  id: number
  taskId: number | null
  taskName: string
  durationMinutes: number
  startedAt: string
  notes: string
}

export interface Book {
  id: number
  title: string
  author: string
  pages: number
  pagesRead: number
  status: BookStatus
  color: string
  startedAt: string
  finishedAt: string
}

export interface Skill {
  id: number
  name: string
  cat: SkillCat
  targetHours: number
  loggedHours: number
}

export interface JournalEntry {
  date: string
  priorities: string
  wins: string
  blockers: string
  reflection: string
  temptationLog: string
}

export interface AppState {
  // Data
  projects: Project[]
  tasks: Task[]
  habits: Habit[]
  sessions: FocusSession[]
  books: Book[]
  skills: Skill[]
  journal: Record<string, JournalEntry>
  streak: number
  weekFocus: number[]

  // Actions — Projects
  addProject: (p: Omit<Project, 'id' | 'createdAt'>) => void
  updateProject: (id: number, updates: Partial<Project>) => void
  deleteProject: (id: number) => void

  // Actions — Tasks
  addTask: (t: Omit<Task, 'id' | 'createdAt'>) => void
  updateTask: (id: number, updates: Partial<Task>) => void
  deleteTask: (id: number) => void
  toggleTask: (id: number) => void

  // Actions — Habits
  addHabit: (h: Omit<Habit, 'id' | 'streak' | 'doneToday' | 'lastLoggedDate'>) => void
  toggleHabitToday: (id: number) => void
  deleteHabit: (id: number) => void
  resetHabitsForNewDay: () => void

  // Actions — Focus
  addSession: (s: Omit<FocusSession, 'id'>) => void

  // Actions — Books
  addBook: (b: Omit<Book, 'id' | 'startedAt' | 'finishedAt'>) => void
  updateBook: (id: number, updates: Partial<Book>) => void
  deleteBook: (id: number) => void

  // Actions — Skills
  addSkill: (s: Omit<Skill, 'id'>) => void
  logSkillHours: (id: number, hours: number) => void
  deleteSkill: (id: number) => void

  // Actions — Journal
  saveJournalEntry: (entry: JournalEntry) => void
}

const BOOK_COLORS = ['#c8861a','#2d7a4f','#2471a3','#8b4513','#5a3a6b','#1a6b5a','#a03050','#405080']

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // ===== INITIAL STATE =====
      streak: 7,
      weekFocus: [1.5, 2.2, 0.8, 3.1, 1.8, 2.5, 1.4],

      projects: [
        { id: 1, name: 'FocusOS App', desc: 'Build personal productivity system', status: 'in-progress', deadline: '2026-06-01', createdAt: '2026-04-01' },
        { id: 2, name: 'Arabic Learning', desc: 'Reach B1 level by year end', status: 'in-progress', deadline: '2026-12-31', createdAt: '2026-01-01' },
        { id: 3, name: 'Fitness Routine', desc: '3x per week strength training', status: 'todo', deadline: '2026-05-01', createdAt: '2026-04-20' },
        { id: 4, name: 'Backend API', desc: 'NestJS + SQLite REST API', status: 'done', deadline: '2026-04-10', createdAt: '2026-03-15' },
      ],

      tasks: [
        { id: 1, title: 'Setup NestJS project structure', projectId: 1, priority: 'high', status: 'done', due: '2026-04-25', createdAt: '2026-04-20' },
        { id: 2, title: 'Design database schema with Drizzle', projectId: 1, priority: 'high', status: 'done', due: '2026-04-25', createdAt: '2026-04-20' },
        { id: 3, title: 'Build projects CRUD endpoints', projectId: 1, priority: 'med', status: 'done', due: '2026-04-25', createdAt: '2026-04-21' },
        { id: 4, title: 'Implement Pomodoro timer logic', projectId: 1, priority: 'med', status: 'todo', due: '2026-04-25', createdAt: '2026-04-22' },
        { id: 5, title: 'Build React dashboard layout', projectId: 1, priority: 'high', status: 'in-progress', due: '2026-04-26', createdAt: '2026-04-23' },
        { id: 6, title: 'Study Arabic alphabet — lesson 4', projectId: 2, priority: 'med', status: 'todo', due: '2026-04-25', createdAt: '2026-04-24' },
        { id: 7, title: 'Review vocabulary flashcards 30min', projectId: 2, priority: 'low', status: 'todo', due: '2026-04-25', createdAt: '2026-04-24' },
        { id: 8, title: 'Buy resistance bands', projectId: 3, priority: 'low', status: 'todo', due: '2026-04-27', createdAt: '2026-04-24' },
      ],

      habits: [
        { id: 1, name: 'Read 30 minutes', cat: 'reading', streak: 7, doneToday: false, lastLoggedDate: '' },
        { id: 2, name: 'No social media', cat: 'no-bad', streak: 7, doneToday: false, lastLoggedDate: '' },
        { id: 3, name: 'No AI for personal tasks', cat: 'no-bad', streak: 3, doneToday: false, lastLoggedDate: '' },
        { id: 4, name: 'Exercise 30 min', cat: 'health', streak: 4, doneToday: false, lastLoggedDate: '' },
        { id: 5, name: 'Study a new skill 1h', cat: 'professional', streak: 2, doneToday: false, lastLoggedDate: '' },
      ],

      sessions: [
        { id: 1, taskId: 5, taskName: 'Build React dashboard layout', durationMinutes: 25, startedAt: '2026-04-25T09:14:00', notes: '' },
        { id: 2, taskId: 6, taskName: 'Study Arabic alphabet', durationMinutes: 25, startedAt: '2026-04-25T08:30:00', notes: '' },
      ],

      books: [
        { id: 1, title: 'Deep Work', author: 'Cal Newport', pages: 296, pagesRead: 296, status: 'done', color: '#c8861a', startedAt: '2026-01-10', finishedAt: '2026-02-01' },
        { id: 2, title: 'Atomic Habits', author: 'James Clear', pages: 320, pagesRead: 180, status: 'reading', color: '#2d7a4f', startedAt: '2026-03-15', finishedAt: '' },
        { id: 3, title: 'The Pragmatic Programmer', author: 'Hunt & Thomas', pages: 352, pagesRead: 0, status: 'queue', color: '#2471a3', startedAt: '', finishedAt: '' },
        { id: 4, title: "Man's Search for Meaning", author: 'Viktor Frankl', pages: 200, pagesRead: 200, status: 'done', color: '#8b4513', startedAt: '2026-02-05', finishedAt: '2026-02-20' },
        { id: 5, title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', pages: 499, pagesRead: 0, status: 'queue', color: '#5a3a6b', startedAt: '', finishedAt: '' },
      ],

      skills: [
        { id: 1, name: 'TypeScript / NestJS', cat: 'technical', targetHours: 200, loggedHours: 68 },
        { id: 2, name: 'Arabic Language', cat: 'language', targetHours: 300, loggedHours: 42 },
        { id: 3, name: 'System Design', cat: 'technical', targetHours: 100, loggedHours: 15 },
        { id: 4, name: 'Public Speaking', cat: 'soft-skill', targetHours: 50, loggedHours: 8 },
      ],

      journal: {},

      // ===== PROJECTS =====
      addProject: (p) => set((s) => ({
        projects: [...s.projects, { ...p, id: Date.now(), createdAt: new Date().toISOString() }]
      })),
      updateProject: (id, updates) => set((s) => ({
        projects: s.projects.map(p => p.id === id ? { ...p, ...updates } : p)
      })),
      deleteProject: (id) => set((s) => ({ projects: s.projects.filter(p => p.id !== id) })),

      // ===== TASKS =====
      addTask: (t) => set((s) => ({
        tasks: [...s.tasks, { ...t, id: Date.now(), createdAt: new Date().toISOString() }]
      })),
      updateTask: (id, updates) => set((s) => ({
        tasks: s.tasks.map(t => t.id === id ? { ...t, ...updates } : t)
      })),
      deleteTask: (id) => set((s) => ({ tasks: s.tasks.filter(t => t.id !== id) })),
      toggleTask: (id) => set((s) => ({
        tasks: s.tasks.map(t => t.id === id
          ? { ...t, status: t.status === 'done' ? 'todo' : 'done' }
          : t
        )
      })),

      // ===== HABITS =====
      addHabit: (h) => set((s) => ({
        habits: [...s.habits, { ...h, id: Date.now(), streak: 0, doneToday: false, lastLoggedDate: '' }]
      })),
      toggleHabitToday: (id) => set((s) => ({
        habits: s.habits.map(h => {
          if (h.id !== id) return h
          const done = !h.doneToday
          return { ...h, doneToday: done, streak: done ? h.streak + 1 : Math.max(0, h.streak - 1), lastLoggedDate: new Date().toISOString().split('T')[0] }
        })
      })),
      deleteHabit: (id) => set((s) => ({ habits: s.habits.filter(h => h.id !== id) })),
      resetHabitsForNewDay: () => set((s) => ({
        habits: s.habits.map(h => ({ ...h, doneToday: false }))
      })),

      // ===== FOCUS =====
      addSession: (session) => set((s) => ({
        sessions: [{ ...session, id: Date.now() }, ...s.sessions],
        weekFocus: s.weekFocus.map((h, i) => i === 6
          ? Math.round((h + session.durationMinutes / 60) * 10) / 10
          : h
        )
      })),

      // ===== BOOKS =====
      addBook: (b) => {
        const id = Date.now()
        set((s) => ({
          books: [...s.books, { ...b, id, startedAt: b.status === 'reading' ? new Date().toISOString().split('T')[0] : '', finishedAt: b.status === 'done' ? new Date().toISOString().split('T')[0] : '', color: BOOK_COLORS[s.books.length % BOOK_COLORS.length] }]
        }))
      },
      updateBook: (id, updates) => set((s) => ({
        books: s.books.map(b => b.id === id ? { ...b, ...updates } : b)
      })),
      deleteBook: (id) => set((s) => ({ books: s.books.filter(b => b.id !== id) })),

      // ===== SKILLS =====
      addSkill: (skill) => set((s) => ({
        skills: [...s.skills, { ...skill, id: Date.now() }]
      })),
      logSkillHours: (id, hours) => set((s) => ({
        skills: s.skills.map(sk => sk.id === id
          ? { ...sk, loggedHours: Math.round((sk.loggedHours + hours) * 10) / 10 }
          : sk
        )
      })),
      deleteSkill: (id) => set((s) => ({ skills: s.skills.filter(sk => sk.id !== id) })),

      // ===== JOURNAL =====
      saveJournalEntry: (entry) => set((s) => ({
        journal: { ...s.journal, [entry.date]: entry }
      })),
    }),
    {
      name: 'focusos-storage',
    }
  )
)
