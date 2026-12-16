import { useEffect, useState } from "react";
import "./styles/tokens.css";
import { TaskForm } from "./components/TaskForm";
import { TaskCard } from "./components/TaskCard";

const STORAGE_KEY = "sprint_tasks_v1";

function loadTasks() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(
        (item) =>
          item !== null &&
          typeof item === "object" &&
          !Array.isArray(item) &&
          typeof item.id === "string" &&
          item.id.trim().length > 0 &&
          typeof item.title === "string" &&
          item.title.trim().length > 0 &&
          ["Todo", "In Progress", "Done"].includes(item.status) &&
          ["Low", "Medium", "High"].includes(item.priority),
      )
      .map((item) => ({
        ...item,
        note: typeof item.note === "string" ? item.note : "",
      }));
  } catch {
    return [];
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusErrors, setStatusErrors] = useState({});

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function handleAddTask(newTask) {
    setTasks((prev) => [newTask, ...prev]);
  }

  function handleStatusChange(id, nextStatus) {
    const task = tasks.find((item) => item.id === id);
    if (
      task?.priority === "High" &&
      nextStatus === "Done" &&
      (task.note?.trim().length ?? 0) < 10
    ) {
      setStatusErrors((prev) => ({
        ...prev,
        [id]:
          "High-priority tasks need a completion/blocker note of at least 10 characters before they can be marked Done.",
      }));
      return;
    }

    setStatusErrors((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: nextStatus } : task,
      ),
    );
  }

  function handleNoteChange(id, note) {
    if (note.trim().length >= 10) {
      setStatusErrors((prev) => {
        if (!prev[id]) return prev;

        const next = { ...prev };
        delete next[id];
        return next;
      });
    }

    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, note } : task)),
    );
  }

  function handleDelete(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    setStatusErrors((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  const visibleTasks = tasks.filter(
    (task) =>
      (statusFilter === "All" || task.status === statusFilter) &&
      (priorityFilter === "All" || task.priority === priorityFilter),
  );

  return (
    <main className="board-app">
      <header>
        <h1>Sprint Task Board</h1>
      </header>
      <TaskForm onAddTask={handleAddTask} />

      <section className="board-controls" aria-label="Task filters">
        <div>
          <label htmlFor="status-filter">Filter by status</label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option>All</option>
            <option>Todo</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
        </div>
        <div>
          <label htmlFor="priority-filter">Filter by priority</label>
          <select
            id="priority-filter"
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
          >
            <option>All</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
      </section>

      <section className="task-list" aria-label="Tasks">
        {visibleTasks.length === 0 ? (
          <p className="empty-state">
            {tasks.length === 0
              ? "No tasks yet. Add one above to get started."
              : "No tasks match the selected filters."}
          </p>
        ) : (
          visibleTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={handleStatusChange}
              onNoteChange={handleNoteChange}
              onDelete={handleDelete}
              statusError={statusErrors[task.id]}
            />
          ))
        )}
      </section>
    </main>
  );
}
