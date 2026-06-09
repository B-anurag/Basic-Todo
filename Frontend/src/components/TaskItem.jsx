function TaskItem({ task, onToggleTask, onDeleteTask }) {
  return (
    <li className={task.completed ? 'task-item complete' : 'task-item'}>
      <button
        type="button"
        className={task.completed ? 'tick-box completed' : 'tick-box'}
        onClick={() => onToggleTask(task)}
        aria-label={task.completed ? 'Mark task incomplete' : 'Mark task complete'}
        aria-pressed={task.completed ? 'true' : 'false'}
        title={task.completed ? 'Completed - click to mark as active' : 'Mark as complete'}
      >
        {/* SVG checkmark for crisp scaling and animation */}
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path
            d="M20.285 6.708a1 1 0 00-1.427-1.416l-8.19 8.257-3.55-3.579a1 1 0 10-1.415 1.415l4.257 4.294a1 1 0 001.428 0l9.097-9.271z"
            fill="currentColor"
            className="check"
          />
        </svg>
      </button>

      <div className="task-text">
        <h3>{task.title}</h3>
        <p>{task.completed ? 'Completed' : 'Active'}</p>
      </div>

      <button type="button" className="delete-button" onClick={() => onDeleteTask(task._id)}>
        Delete
      </button>
    </li>
  )
}

export default TaskItem
