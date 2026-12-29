import { useState, useEffect } from "react";
import type { Task, Filter } from "../types/task";
import { useLocalStorage } from "../hooks/useLocalStorage";
import Header from "./Header";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";

export default function TaskBoard() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(
    "taskflow-tasks",
    []
  );

  const [filter, setFilter] = useState<Filter>("All");

  function addTask(title: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };

    setTasks((previous) => [...previous, newTask]);
  }

  function toggleTask(id: string) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id: string) {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  }

  function editTask(id: string, title: string) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, title } : task
      )
    );
  }

  // Filter tasks based on the selected tab
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Active") return !task.completed;
    if (filter === "Done") return task.completed;
    return true;
  });

  // Calculate the number of unfinished tasks
  const openCount = tasks.filter(
    (task) => !task.completed
  ).length;

  // Update the browser tab title dynamically
  useEffect(() => {
    document.title = `TaskFlow (${openCount} open)`;
  }, [openCount]);

  const filters: Filter[] = ["All", "Active", "Done"];

  return (
    <main className="task-board">
      <Header
        openCount={openCount}
        totalCount={tasks.length}
      />

      <section className="board-content">
        <AddTaskForm onAdd={addTask} />

        <div className="filter-bar">
          <div className="filters">
            {filters.map((item) => (
              <button
                key={item}
                className={`filter-btn ${
                  filter === item ? "active" : ""
                }`}
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
              >
                {item}
              </button>
            ))}
          </div>

          <span className="task-count">
            {openCount} {openCount === 1 ? "task" : "tasks"} remaining
          </span>
        </div>

        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
      </section>

      <footer className="footer">
        TaskFlow · Make every task count.
      </footer>
    </main>
  );
}
