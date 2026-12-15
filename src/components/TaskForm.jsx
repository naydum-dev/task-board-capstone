import { useState } from "react";

export function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    onAddTask({
      id: crypto.randomUUID(),
      title: trimmed,
      status: "Todo",
      priority: "Medium",
      note: "",
    });
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <label htmlFor="task-title">New task</label>
      <input
        id="task-title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter a task title..."
      />
      <button type="submit">Add Task</button>
    </form>
  );
}
