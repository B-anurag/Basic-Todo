import { useEffect, useMemo, useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import { createTask, deleteTask, getTasks, updateTask } from './services/taskService'

function App() {
  // Step 1: keep the app state in one place.
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Step 2: show how many tasks are done.
  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  )

  // Step 3: load tasks from the service layer.
  const loadTasks = async () => {
    setLoading(true)
    setError('')

    try {
      const data = await getTasks()
      setTasks(data)
    } catch (loadError) {
      setError(loadError.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  // Step 4: fetch tasks once when the app opens.
  useEffect(() => {
    loadTasks()
  }, [])

  // Step 5: create a new task.
  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      setError('Task title cannot be empty')
      return
    }

    setSaving(true)
    setError('')

    try {
      const createdTask = await createTask(trimmedTitle)
      setTasks((currentTasks) => [createdTask, ...currentTasks])
      setTitle('')
    } catch (createError) {
      setError(createError.message || 'Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  // Step 6: mark a task complete or incomplete.
  const handleToggleTask = async (task) => {
    setError('')

    try {
      const updatedTask = await updateTask(task._id, { completed: !task.completed })
      setTasks((currentTasks) =>
        currentTasks.map((currentTask) =>
          currentTask._id === updatedTask._id ? updatedTask : currentTask,
        ),
      )
    } catch (updateError) {
      setError(updateError.message || 'Something went wrong')
    }
  }

  // Step 7: remove a task.
  const handleDeleteTask = async (taskId) => {
    setError('')

    try {
      await deleteTask(taskId)
      setTasks((currentTasks) => currentTasks.filter((task) => task._id !== taskId))
    } catch (deleteError) {
      setError(deleteError.message || 'Something went wrong')
    }
  }

  return (
    <main className="page-shell">
      <section className="app-card">
        {/* Step 8: page heading and summary. */}
        <div className="hero-copy">
          <p className="eyebrow">Basic Todo</p>
          <h1>Today's Task</h1>
          <p className="subtitle">Track tasks, mark them done, and keep them synced.</p>
        </div>

        {/* Step 9: form is split into its own component. */}
        <TaskForm title={title} setTitle={setTitle} onSubmit={handleSubmit} saving={saving} />

        <div className="meta-row">
          <span>{tasks.length} total</span>
          <span>{completedCount} completed</span>
        </div>

        {loading ? <p className="notice">Loading tasks...</p> : null}
        {error ? <p className="notice error">{error}</p> : null}

        {/* Step 10: task list is split into its own component. */}
        <TaskList tasks={tasks} onToggleTask={handleToggleTask} onDeleteTask={handleDeleteTask} />
      </section>
    </main>
  )
}

export default App