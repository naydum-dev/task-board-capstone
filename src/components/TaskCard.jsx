export function TaskCard({
  task,
  onStatusChange,
  onNoteChange,
  onDelete,
  statusError,
}) {
  return (
    <article className="task-card">
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete ${task.title}`}
        >
          Delete
        </button>
      </div>
      <div className="task-meta">
        <span className={`priority priority-${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
        <span className="status">{task.status}</span>
      </div>
      {task.priority === "High" && (
        <div className="task-note">
          <label htmlFor={`task-note-${task.id}`}>
            Completion/blocker note
          </label>
          <textarea
            id={`task-note-${task.id}`}
            value={task.note || ""}
            onChange={(event) => onNoteChange(task.id, event.target.value)}
            placeholder="Required before marking High priority Done"
          />
        </div>
      )}
      {statusError && (
        <p className="validation-message" role="alert">
          {statusError}
        </p>
      )}
      <div className="task-actions">
        <button
          type="button"
          onClick={() => onStatusChange(task.id, "Todo")}
          aria-pressed={task.status === "Todo"}
        >
          Todo
        </button>
        <button
          type="button"
          onClick={() => onStatusChange(task.id, "In Progress")}
          aria-pressed={task.status === "In Progress"}
        >
          In Progress
        </button>
        <button
          type="button"
          onClick={() => onStatusChange(task.id, "Done")}
          aria-pressed={task.status === "Done"}
        >
          Done
        </button>
      </div>
    </article>
  );
}
