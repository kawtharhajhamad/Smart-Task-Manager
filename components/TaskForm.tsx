"use client";

import { useState } from "react";
import { Task } from "../types/task";

interface Props {
  addTask: (task: Task) => void;
  t: {
  addTask: string;
  work: string;
  study: string;
  personal: string;
  high: string;
  medium: string;
  low: string;
  taskName: string;
};
}

const TaskForm = ({ addTask,t }: Props) => {

  const [title, setTitle] = useState("");

  const [priority, setPriority] =
    useState<"عالية" | "متوسطة" | "منخفضة">(
      "متوسطة"
    );

  const [category, setCategory] =
    useState<"عمل" | "دراسة" | "شخصي">(
      "عمل"
    );

  const submitHandler = (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();

    if (!title.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      priority,
      category,
      completed: false,
      createdAt:
        new Date().toLocaleDateString("ar-EG"),
    };

    addTask(newTask);

    setTitle("");
  };

  return (
    <form
      className="task-form"
      onSubmit={submitHandler}
    >

      <input
        type="text"
        placeholder={t.addTask}
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <select
        value={priority}
        onChange={(e) =>
          setPriority(
            e.target.value as
              | "عالية"
              | "متوسطة"
              | "منخفضة"
          )
        }
      >

        <option value="عالية">
  {t.high}
</option>

<option value="متوسطة">
  {t.medium}
</option>

<option value="منخفضة">
  {t.low}
</option>

      </select>

      <select
        value={category}
        onChange={(e) =>
          setCategory(
            e.target.value as
              | "عمل"
              | "دراسة"
              | "شخصي"
          )
        }
      >

        <option value="عمل">
  {t.work}
</option>

<option value="دراسة">
  {t.study}
</option>

<option value="شخصي">
  {t.personal}
</option>

      </select>

      <button type="submit">
        إضافة مهمة
      </button>

    </form>
  );
};

export default TaskForm;