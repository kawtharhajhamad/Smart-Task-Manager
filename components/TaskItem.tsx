"use client";

import { Task } from "../types/task";

interface Props {
  task: Task;
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
  t: {
    delete: string;
    complete: string;
    cancel: string;
    high: string;
    medium: string;
    low: string;
    work: string;
    study: string;
    personal: string;
  };
}

const TaskItem = ({ task, deleteTask, toggleTask, t }: Props) => {
  
  const priorityClass =
    task.priority === "عالية"
      ? "high"
      : task.priority === "متوسطة"
      ? "medium"
      : "low";

  return (
    <div className="task-item">
      <div className="task-info">
        <h3 className={task.completed ? "completed" : ""}>
          {task.title}
        </h3>

        <div className="task-tags">
          {/* Priority */}
          <span className={`tag ${priorityClass}`}>
            {task.priority === "عالية"
              ? t.high
              : task.priority === "متوسطة"
              ? t.medium
              : t.low}
          </span>

          {/* Category */}
          <span className="tag category">
            {task.category === "عمل"
              ? t.work
              : task.category === "دراسة"
              ? t.study
              : t.personal}
          </span>

          {/* Date */}
          <span className="date-tag">
            {task.createdAt}
          </span>
        </div>
      </div>

      <div className="task-actions">
  <button
    className="complete-btn"
    onClick={() => toggleTask(task.id)}
  >
    {task.completed ? t.cancel : t.complete}
  </button>

  <button
    className="delete-btn"
    onClick={() => deleteTask(task.id)}
  >
    {t.delete}
  </button>
</div>
    </div>
  );
};

export default TaskItem;  