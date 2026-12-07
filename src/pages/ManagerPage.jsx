import { useContext, useEffect, useState } from "react";
import { usePageTitle } from "../hooks/usePageTitle";
import { Tasks } from "../context/TasksContext";
import { Dark } from "../context/DarkContext";
import { TaskList } from "../components/TaskList";
import { SearchBar } from "../components/SearchBar";
import { Link } from "react-router";

export function ManagerPage() {
  const { tasks } = useContext(Tasks);
  const { isDark } = useContext(Dark);
  const newTaskColors = isDark
    ? "bg-coral-pink hover:bg-coral-pink-hover active:bg-coral-pink-pressed focus-visible:outline-coral-pink"
    : "bg-tangerine hover:bg-tangerine-hover active:bg-tangerine-pressed focus-visible:outline-graphite";
  const [filters, setFilters] = useState({
    query: "",
    tags: [],
    priority: { num: 0, rel: "equals" },
    completed: "",
    sort: { order: "created", descending: true },
  });

  const sortTasks = (filteredTasks, filters) => {
    let sorted = [...filteredTasks];
    switch (filters.sort.order) {
      default:
        sorted.sort(
          (a, b) =>
            new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
        );
        break;
      case "due":
        sorted.sort(
          (a, b) =>
            new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
        );
        break;
      case "created":
        sorted.sort(
          (a, b) =>
            new Date(a.createdDate).getTime() -
            new Date(b.createdDate).getTime(),
        );
        break;
      case "priority":
        sorted.sort((a, b) => a.priority - b.priority);
        break;
    }
    return filters.sort.descending ? sorted.reverse() : sorted;
  };

  const filterTasks = (filters, tasks) => {
    let filtered = [...tasks];
    if (filters.query) {
      filtered = filtered.filter((t) =>
        t.title.toLowerCase().includes(filters.query.toLowerCase()),
      );
    }
    if (filters.tags.length > 0)
      filtered = filtered.filter((t) =>
        t.tags.some((tag) => filters.tags.includes(tag)),
      );
    if (filters.priority.num) {
      switch (filters.priority.rel) {
        case "greater":
          filtered = filtered.filter(
            (t) => Number(t.priority) >= Number(filters.priority.num),
          );
          break;
        case "less":
          filtered = filtered.filter(
            (t) => Number(t.priority) <= Number(filters.priority.num),
          );
          break;
        case "equals":
          filtered = filtered.filter(
            (t) => Number(t.priority) === Number(filters.priority.num),
          );
          break;
        default:
          filtered = filtered.filter(
            (t) => Number(t.priority) === Number(filters.priority.num),
          );
          break;
      }
    }
    if (filters.completed === "completed") {
      filtered = filtered.filter((t) => t.isDone);
    }
    if (filters.completed === "uncomplete") {
      filtered = filtered.filter((t) => !t.isDone);
    }
    return sortTasks(filtered, filters);
  };

  usePageTitle("TaskManager");
  window.filters = filters;
  return (
    <>
      <div className="flex flex-col gap-10">
        <SearchBar filters={filters} setFilters={setFilters} />
        <Link
          to="new"
          className={`inline-flex min-h-11 items-center self-start rounded-lg px-4 py-2 text-sm font-semibold text-graphite shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${newTaskColors}`}
        >
          New Task
        </Link>
        <TaskList tasks={filterTasks(filters, tasks)} setFilters={setFilters} />
      </div>
    </>
  );
}
