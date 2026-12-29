import { useState } from "react";
import type { FormEvent } from "react";

interface AddTaskFormProps {
  onAdd: (title: string) => void;
}

export default function AddTaskForm({
  onAdd,
}: AddTaskFormProps) {
  const [title, setTitle] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim()) return;

    onAdd(title.trim());
    setTitle("");
  }

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What do you need to do?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="New task title"
        required
      />

      <button type="submit" disabled={!title.trim()}>
        + Add Task
      </button>
    </form>
  );
}
