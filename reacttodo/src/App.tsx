import { useEffect, useState } from 'react'
import './App.css'
import { dayNames } from './types'
import type { Dashboard, DayName, TodoTask, TodoUser } from './types'
import type { FormEvent } from 'react'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? ''
const emptyDashboard: Dashboard = { users: [], tasks: [] }
const breakpointDescriptions = {
  mobile: 'Mobile under 768px',
  tablet: 'Tablet from 768px to 1023px',
  smallDesktop: 'Small desktop from 1024px to 1439px',
  largeDesktop: 'Large desktop at 1440px and wider',
} as const
const dayOrder = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

type BreakpointName = keyof typeof breakpointDescriptions
type AccordionName = 'user' | 'task'
type Toast = { id: number; message: string }
type ValidationErrors = { user?: string; task?: string }

function getBreakpoint(width: number): BreakpointName {
  if (width < 768) return 'mobile'
  if (width < 1024) return 'tablet'
  if (width < 1440) return 'smallDesktop'
  return 'largeDesktop'
}

async function readJson<T>(path: string, init?: RequestInit): Promise<T> {
  // React Talking point #2: This generic fetch helper is the React equivalent of the Razor TodoApiClient service.
  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
  return (await response.json()) as T
}

function App() {
  // React Talking point #3: React keeps view state in hooks, while Razor keeps similar state in a PageModel.
  const [dashboard, setDashboard] = useState<Dashboard>(emptyDashboard)
  const [userName, setUserName] = useState('')
  const [userEmail, setUserEmail] = useState('')
  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [scheduledDay, setScheduledDay] = useState<DayName>('Monday')
  const [assignedUserId, setAssignedUserId] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'completed'>('all')
  const [dayFilter, setDayFilter] = useState<'all' | DayName>('all')
  const [sortFilter, setSortFilter] = useState<'scheduledDay' | 'title' | 'status'>('scheduledDay')
  const [error, setError] = useState<string | null>(null)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [toasts, setToasts] = useState<Toast[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth)
  const [breakpoint, setBreakpoint] = useState<BreakpointName>(() => getBreakpoint(window.innerWidth))
  const [openAccordion, setOpenAccordion] = useState<AccordionName>('task')

  useEffect(() => {
    void loadDashboard()
  }, [])

  useEffect(() => {
    function handleResize() {
      const width = window.innerWidth
      setViewportWidth(width)
      setBreakpoint(getBreakpoint(width))
    }

    window.addEventListener('resize', handleResize)
    handleResize()
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  function pushToast(message: string) {
    const id = Date.now() + Math.random()
    setToasts((current) => [...current, { id, message }])
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
    }, 4000)
  }

  async function loadDashboard() {
    try {
      setIsLoading(true)
      const data = await readJson<Dashboard>('/api/dashboard')
      setDashboard(data)
      setError(null)
    } catch {
      setError('The API is unavailable. Start DotnetApi first so this React client can share the same backend.')
    } finally {
      setIsLoading(false)
    }
  }

  function validateUserForm() {
    if (!userName.trim()) return 'Name is required.'
    if (!userEmail.trim()) return 'Email is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail)) return 'Enter a valid email address.'
    return ''
  }

  function validateTaskForm() {
    if (!taskTitle.trim()) return 'Title is required.'
    return ''
  }

  async function handleCreateUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationMessage = validateUserForm()
    if (validationMessage) {
      setErrors((current) => ({ ...current, user: validationMessage }))
      pushToast(validationMessage)
      return
    }

    await readJson<TodoUser>('/api/users', {
      method: 'POST',
      body: JSON.stringify({ name: userName, email: userEmail }),
    })

    setErrors((current) => ({ ...current, user: undefined }))
    setUserName('')
    setUserEmail('')
    setOpenAccordion('task')
    pushToast('User created')
    await loadDashboard()
  }

  async function handleCreateTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationMessage = validateTaskForm()
    if (validationMessage) {
      setErrors((current) => ({ ...current, task: validationMessage }))
      pushToast(validationMessage)
      return
    }

    await readJson<TodoTask>('/api/tasks', {
      method: 'POST',
      body: JSON.stringify({
        title: taskTitle,
        description: taskDescription,
        scheduledDay,
        assignedUserId: assignedUserId ? Number(assignedUserId) : null,
      }),
    })

    setErrors((current) => ({ ...current, task: undefined }))
    setTaskTitle('')
    setTaskDescription('')
    setScheduledDay('Monday')
    setAssignedUserId('')
    pushToast('Task created')
    await loadDashboard()
  }

  async function completeTask(id: number) {
    await readJson<TodoTask>(`/api/tasks/${id}/complete`, { method: 'PUT' })
    pushToast('Task completed')
    await loadDashboard()
  }

  async function deleteTask(id: number) {
    const response = await fetch(`${apiBaseUrl}/api/tasks/${id}`, { method: 'DELETE' })
    if (!response.ok) throw new Error(`Delete failed with status ${response.status}`)
    pushToast('Task deleted')
    await loadDashboard()
  }

  const filteredTasks = dashboard.tasks
    // React Talking point #4: Client-side filtering/sorting is the kind of UI logic frontend teams often keep in TypeScript.
    .filter((task) => (statusFilter === 'all' ? true : statusFilter === 'completed' ? task.isCompleted : !task.isCompleted))
    .filter((task) => (dayFilter === 'all' ? true : task.scheduledDay === dayFilter))
    .sort((a, b) => {
      if (sortFilter === 'title') return a.title.localeCompare(b.title)
      if (sortFilter === 'status') return Number(a.isCompleted) - Number(b.isCompleted)
      return dayOrder.indexOf(a.scheduledDay) - dayOrder.indexOf(b.scheduledDay)
    })

  return (
    <div className={`app-shell breakpoint-${breakpoint}`}>
      <div className="toast-stack">
        {toasts.map((toast) => (
          <div className="toast-message toast-visible" key={toast.id}>
            {toast.message}
          </div>
        ))}
      </div>

      <nav className="top-nav">
        <div>
          <p className="eyebrow">React + TypeScript</p>
          <h1>Green client, same .NET backend.</h1>
        </div>
        <p className="nav-note">TypeScript types here line up with the C# records in the API, so the shape of the app stays familiar.</p>
      </nav>

      <main className="content-grid">
        <section className="hero-card reveal-card">
          <div>
            <p className="eyebrow">Presentation angle</p>
            <h2>One backend, two frontends, shared mental model.</h2>
            <p>React uses typed fetch calls and local state. Razor uses a typed HttpClient and page handlers.</p>
          </div>
          <div className="api-card">
            <span className="badge">API endpoints</span>
            <code>GET /api/dashboard</code>
            <code>POST /api/users</code>
            <code>POST /api/tasks</code>
            <code>PUT /api/tasks/:id/complete</code>
            <code>DELETE /api/tasks/:id</code>
          </div>
        </section>

        <section className="panel responsive-panel reveal-card">
          <div className="section-heading">
            <div><p className="eyebrow">Responsive JavaScript</p><h2>Current breakpoint: {breakpointDescriptions[breakpoint]}</h2></div>
            <span className="badge">{viewportWidth}px</span>
          </div>
          <p>The React app listens for resize events and the Razor app mirrors the same idea with vanilla JavaScript.</p>
        </section>

        {error ? <section className="alert-card reveal-card">{error}</section> : null}

        <section className="form-grid">
          <article className={`panel accordion-panel reveal-card ${openAccordion === 'user' ? 'accordion-open' : ''}`}>
            <button type="button" className="accordion-toggle" aria-expanded={openAccordion === 'user'} onClick={() => setOpenAccordion('user')}>
              <span><span className="eyebrow">Animated form</span><strong>Create User</strong></span>
              <span className="accordion-icon">{openAccordion === 'user' ? '−' : '+'}</span>
            </button>
            <div className="accordion-body"><div className="accordion-inner">
              <form className="stack" onSubmit={(event) => void handleCreateUser(event)} noValidate>
                {errors.user ? <div className="validation-summary">{errors.user}</div> : null}
                <label><span>Name</span><input className={!userName.trim() && errors.user ? 'input-invalid' : ''} value={userName} onChange={(event) => setUserName(event.target.value)} required /></label>
                <label><span>Email</span><input className={errors.user ? 'input-invalid' : ''} type="email" value={userEmail} onChange={(event) => setUserEmail(event.target.value)} required /></label>
                <button type="submit">Add User</button>
              </form>
            </div></div>
          </article>

          <article className={`panel accordion-panel reveal-card ${openAccordion === 'task' ? 'accordion-open' : ''}`}>
            <button type="button" className="accordion-toggle" aria-expanded={openAccordion === 'task'} onClick={() => setOpenAccordion('task')}>
              <span><span className="eyebrow">Animated form</span><strong>Create Task</strong></span>
              <span className="accordion-icon">{openAccordion === 'task' ? '−' : '+'}</span>
            </button>
            <div className="accordion-body"><div className="accordion-inner">
              <form className="stack" onSubmit={(event) => void handleCreateTask(event)} noValidate>
                {errors.task ? <div className="validation-summary">{errors.task}</div> : null}
                <label><span>Title</span><input className={!taskTitle.trim() && errors.task ? 'input-invalid' : ''} value={taskTitle} onChange={(event) => setTaskTitle(event.target.value)} required /></label>
                <label><span>Description</span><textarea rows={3} value={taskDescription} onChange={(event) => setTaskDescription(event.target.value)} /></label>
                <label><span>Scheduled day</span><select value={scheduledDay} onChange={(event) => setScheduledDay(event.target.value as DayName)}>{dayNames.map((day) => <option key={day} value={day}>{day}</option>)}</select></label>
                <label><span>Assigned user</span><select value={assignedUserId} onChange={(event) => setAssignedUserId(event.target.value)}><option value="">Unassigned</option>{dashboard.users.map((user) => <option key={user.id} value={user.id}>{user.name} ({user.email})</option>)}</select></label>
                <button type="submit">Add Task</button>
              </form>
            </div></div>
          </article>
        </section>

        <section className="panel reveal-card">
          <div className="section-heading">
            <div><p className="eyebrow">Users</p><h2>People in the tracker</h2></div>
            <span className="badge">{dashboard.users.length} users</span>
          </div>
          <div className="user-grid">{dashboard.users.map((user) => <article className="user-card" key={user.id}><strong>{user.name}</strong><span>{user.email}</span></article>)}</div>
        </section>

        <section className="panel reveal-card">
          <div className="section-heading">
            <div><p className="eyebrow">Tasks</p><h2>Weekly todo board</h2></div>
            <span className="badge">{filteredTasks.length} tasks</span>
          </div>
          <div className="task-toolbar">
            <label className="task-filter"><span>Status</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as 'all' | 'open' | 'completed')}><option value="all">All tasks</option><option value="open">Open only</option><option value="completed">Completed only</option></select></label>
            <label className="task-filter"><span>Day</span><select value={dayFilter} onChange={(event) => setDayFilter(event.target.value as 'all' | DayName)}><option value="all">Any day</option>{dayNames.map((day) => <option key={day} value={day}>{day}</option>)}</select></label>
            <label className="task-filter"><span>Sort</span><select value={sortFilter} onChange={(event) => setSortFilter(event.target.value as 'scheduledDay' | 'title' | 'status')}><option value="scheduledDay">Due day</option><option value="title">Title</option><option value="status">Status</option></select></label>
          </div>
          {isLoading ? <p>Loading shared dashboard data...</p> : null}
          <div className="task-list">
            {filteredTasks.map((task) => (
              <article className={`task-card ${task.isCompleted ? 'task-complete' : ''}`} key={task.id}>
                <div className="task-copy">
                  <div className="task-header"><h3>{task.title}</h3><span className="badge">Due {task.scheduledDay}</span></div>
                  <p>{task.description || 'No description provided.'}</p>
                  <div className="task-meta"><span>Assigned to: {task.assignedUserName ?? 'Nobody yet'}</span><span>Status: {task.isCompleted ? 'Completed' : 'Open'}</span><span>Completed on: {task.completedOnDay ?? 'Not completed'}</span></div>
                </div>
                <div className="task-actions">
                  {!task.isCompleted ? <button className="secondary" onClick={() => void completeTask(task.id)} type="button">Complete</button> : null}
                  <button className="danger" onClick={() => void deleteTask(task.id)} type="button">Delete</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
