# FocusOS — Frontend

A local-first personal productivity app. Dark, minimal, intentional.

## Stack
- React 18 + TypeScript
- Vite (dev server + build)
- Zustand (state — persisted to localStorage)
- React Router v6

## Setup

```bash
cd focusos-frontend
npm install
npm run dev
```

Open http://localhost:5173

## Pages
| Route | Description |
|---|---|
| `/` | Dashboard — today's tasks, habits, focus hours |
| `/projects` | Kanban board — todo / in-progress / done |
| `/tasks` | Full task list with filters |
| `/habits` | Daily habit checklist + heatmap + streaks |
| `/focus` | Pomodoro timer with session log |
| `/books` | Reading tracker with progress bars |
| `/skills` | Skill hour tracker with progress |
| `/journal` | Daily reflection journal with past entries |

## Connecting to the NestJS backend

All data is currently stored in `localStorage` via Zustand `persist`.

To connect to the backend API, edit `src/store/useStore.ts` and replace
the Zustand actions with `axios` calls to `http://localhost:3000`.

Example:
# game-board

A productivity and habit-tracking web app with a gamified dashboard.

## Description
This project provides:
- Task management
- Habit tracking
- Journaling
- Skill progress
- Project organization
- Book tracking

All features are combined in a single interactive interface to help users stay productive and organized.

```ts
// Replace this:
addTask: (t) => set(...)

// With:
addTask: async (t) => {
  const res = await axios.post('/api/tasks', t)
  set(s => ({ tasks: [...s.tasks, res.data] }))
}
```

The Vite proxy (`vite.config.ts`) already forwards `/api/*` → `localhost:3000`.

## Data persistence
All data persists in your browser's localStorage under the key `focusos-storage`.
To export: open DevTools → Application → Local Storage → copy the value.
