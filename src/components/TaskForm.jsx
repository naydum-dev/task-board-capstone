import { useState } from "react";

export function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Todo");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError("Enter a task title.");
      return;
    }
    if (
      priority === "High" &&
      status === "Done" &&
      note.trim().length < 10
    ) {
      setError(
        "High-priority tasks need a completion/blocker note of at least 10 characters.",
      );
      return;
    }

    onAddTask({
      id: crypto.randomUUID(),
      title: trimmed,
      status,
      priority,
      note: note.trim(),
    });
    setTitle("");
    setPriority("Medium");
    setStatus("Todo");
    setNote("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="form-field">
        <label htmlFor="task-title">Task title</label>
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            if (error) setError("");
          }}
          placeholder="Enter a task title..."
        />
      </div>
      <div className="form-field">
        <label htmlFor="task-priority">Priority</label>
        <select
          id="task-priority"
          value={priority}
          onChange={(event) => {
            setPriority(event.target.value);
            if (error) setError("");
          }}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="task-status">Status</label>
        <select
          id="task-status"
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            if (error) setError("");
          }}
        >
          <option>Todo</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>
      </div>
      {priority === "High" && status === "Done" && (
        <div className="form-field form-field-wide">
          <label htmlFor="task-note">Completion/blocker note</label>
          <textarea
            id="task-note"
            value={note}
            onChange={(event) => {
              setNote(event.target.value);
              if (error) setError("");
            }}
            placeholder="Describe completion or the blocker (at least 10 characters)"
          />
        </div>
      )}
      {error && (
        <p className="validation-message" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="primary-button">
        Add Task
      </button>
    </form>
  );
}
