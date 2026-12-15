export function TaskCard({ task, onStatusChange }) {
  return (
    <article className="task-card">
      <div>
        <h3>{task.title}</h3>
        <p>
          Priority: {task.priority} | Status: {task.status}
        </p>
      </div>
      <div className="task-actions">
        <button type="button" onClick={() => onStatusChange(task.id, "Todo")}>
          Todo
        </button>
        <button
          type="button"
          onClick={() => onStatusChange(task.id, "In Progress")}
        >
          In Progress
        </button>
        <button type="button" onClick={() => onStatusChange(task.id, "Done")}>
          Done
        </button>
      </div>
    </article>
  );
}
