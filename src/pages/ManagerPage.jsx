import { useContext, useEffect, useState } from "react";
import { usePageTitle } from "../hooks/usePageTitle";
import { Tasks } from "../context/TasksContext";
import { TaskList } from "../components/TaskList";
import { SearchBar } from "../components/SearchBar";
import { Link } from "react-router";

export function ManagerPage() {
  const { tasks } = useContext(Tasks);
  const [filters, setFilters] = useState({
    query: "",
    tags: [],
    priority: { num: 0, rel: "equals" },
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
    return sortTasks(filtered, filters);
  };

  usePageTitle("TaskManager");
  window.filters = filters;
  return (
    <>
      <div className="flex flex-col gap-10">
        <SearchBar filters={filters} setFilters={setFilters} />
        <Link to="new">New Task</Link>
        <TaskList tasks={filterTasks(filters, tasks)} />
      </div>
    </>
  );
}
