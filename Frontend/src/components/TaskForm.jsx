function TaskForm({ title, setTitle, onSubmit, saving }) {
  // Controlled input with accessible labels and classes for styling.
  return (
    <form className="task-form" onSubmit={onSubmit} aria-label="Add task form">
      <input
        className="task-input"
        type="text"
        placeholder="Type the task"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        aria-label="Task title"
      />

      <button className="primary" type="submit" disabled={saving} aria-disabled={saving}>
        {saving ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  )
}

export default TaskForm