"use client";
import { useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import StatsCard from "../components/StatsCard";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { Task } from "../types/task";
import { DropResult } from "@hello-pangea/dnd";
import { translations } from "../translations";
export default function Home() {

const [language, setLanguage] =
  useState<"ar" | "en">("ar");
  const t = translations[language];
useEffect(() => {

  document.body.dir =
    language === "ar"
      ? "rtl"
      : "ltr";

}, [language]);


 const [tasks, setTasks] =
  useState<Task[]>([]);
  useEffect(() => {

  const savedTasks =
    localStorage.getItem("tasks");

  if (savedTasks) {
    setTasks(JSON.parse(savedTasks));
  }

}, []);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState<
    "الكل" | "مكتملة" | "غير مكتملة"
  >("الكل");

  const [categoryFilter, setCategoryFilter] = useState<
    "الكل" | "عمل" | "دراسة" | "شخصي"
  >("الكل");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task: Task) => {
    setTasks((prev) => [task, ...prev]);
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {

      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        filter === "الكل"
          ? true
          : filter === "مكتملة"
          ? task.completed
          : !task.completed;

      const matchesCategory =
        categoryFilter === "الكل"
          ? true
          : task.category === categoryFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory
      );
    });
  }, [tasks, search, filter, categoryFilter]);

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const urgentTasks = tasks.filter(
    (task) => task.priority === "عالية"
  ).length;

  const completionRate =
    totalTasks === 0
      ? 0
      : Math.round(
          (completedTasks / totalTasks) * 100
        );

const handleDragEnd = (
  result: DropResult
) => {

  if (!result.destination) return;

  const items = Array.from(tasks);

  const [reorderedItem] = items.splice(
    result.source.index,
    1
  );

  items.splice(
    result.destination.index,
    0,
    reorderedItem
  );

  setTasks(items);
};

        

  return (
    <div className="app">
      <div className="container">

        <Header
  search={search}
  setSearch={setSearch}
  t={t}
  language={language}
  setLanguage={setLanguage}
/>

        <div className="stats-grid">

          <StatsCard
            title={t.totalTasks}
            value={totalTasks}
          />

          <StatsCard
           title={t.completionRate}
            value={`${completionRate}%`}
          />

          <StatsCard
            title={t.urgentTasks}
            value={urgentTasks}
          />

        </div>

        <div className="main-content">

          <div className="task-section">

            <div className="task-top">

              <TaskForm
  addTask={addTask}
  t={t}
/>

              <div className="filters">

                <button
                  className={
                    filter === t.all
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setFilter("الكل")
                  }
                >
                   {t.all}
                </button>

                <button
                  className={
                    filter === "مكتملة"
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setFilter("مكتملة")
                  }
                >
                 {t.completed}
                </button>

                <button
                  className={
                    filter === "غير مكتملة"
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setFilter("غير مكتملة")
                  }
                >
                 {t.notCompleted}
                </button>

                <select
  value={categoryFilter}
  onChange={(e) =>
    setCategoryFilter(
      e.target.value as
        | "الكل"
        | "عمل"
        | "دراسة"
        | "شخصي"
    )
  }
>
  <option value="الكل">
    {t.Alltask}
  </option>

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

              </div>
            </div>

      <TaskList
  tasks={filteredTasks}
  deleteTask={deleteTask}
  toggleTask={toggleTask}
  handleDragEnd={handleDragEnd}
  t={t}
/>

          </div>

          <div className="sidebar">

            <h2>{t.sections}</h2>

            <div className="category-item">
              <span>{t.work}</span>

              <span>
                {
                  tasks.filter(
                    (task) =>
                      task.category === "عمل"
                  ).length
                }
              </span>
            </div>

            <div className="category-item">
              <span>{t.study}</span>

              <span>
                {
                  tasks.filter(
                    (task) =>
                      task.category === "دراسة"
                  ).length
                }
              </span>
            </div>

            <div className="category-item">
              <span>{t.personal}</span>

              <span>
                {
                  tasks.filter(
                    (task) =>
                      task.category === "شخصي"
                  ).length
                }
              </span>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}