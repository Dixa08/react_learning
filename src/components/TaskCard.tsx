import { useState } from "react";
import type { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

export default function TaskCard({
  task,
  onToggle,
  onDelete,
  onEdit,
}: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);

  function handleSave() {
    if (!editedTitle.trim()) return;

    onEdit(task.id, editedTitle.trim());
    setIsEditing(false);
  }

  return (
    <article className={`task-card ${task.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label={`Toggle ${task.title}`}
      />

      {isEditing ? (
        <input
          className="edit-input"
          value={editedTitle}
          onChange={(e) => setEditedTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave();
            if (e.key === "Escape") setIsEditing(false);
          }}
          aria-label="Edit task title"
          autoFocus
        />
      ) : (
        <span className="task-title">{task.title}</span>
      )}

      <div className="task-actions">
        {isEditing ? (
          <button
            className="edit-btn"
            onClick={handleSave}
            disabled={!editedTitle.trim()}
          >
            Save
          </button>
        ) : (
          <button
            className="edit-btn"
            onClick={() => {
              setEditedTitle(task.title);
              setIsEditing(true);
            }}
          >
            Edit
          </button>
        )}

        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
