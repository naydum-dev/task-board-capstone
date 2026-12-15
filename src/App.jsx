import { useState } from "react";
import "./styles/tokens.css";
import { TaskForm } from "./components/TaskForm";
import { TaskCard } from "./components/TaskCard";

export default function App() {
  const [tasks, setTasks] = useState([]);

  function handleAddTask(newTask) {
    setTasks((prev) => [newTask, ...prev]);
  }

  function handleStatusChange(id, nextStatus) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: nextStatus } : task,
      ),
    );
  }

  return (
    <main className="board-app">
      <header>
        <h1>Sprint Task Board</h1>
      </header>
      <TaskForm onAddTask={handleAddTask} />
      <section className="task-list" aria-label="Tasks">
        {tasks.length === 0 ? (
          <p>No tasks yet. Add one above to get started.</p>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={handleStatusChange}
            />
          ))
        )}
      </section>
    </main>
  );
}
