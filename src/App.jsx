import { Outlet } from "react-router";
import { NavBar } from "./components/NavBar";
import React from "react";
import { DarkContext } from "./context/DarkContext";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { taskReducer } from "./reducer";
import { TasksContext } from "./context/TasksContext";

const dk = "DARKTHEME_KEY";
const tk = "TASK_KEYS";

export default function App() {
  const [isDark, setIsDark] = React.useState(() => {
    const data = localStorage.getItem(dk);
    if (!data) return false;
    try {
      return JSON.parse(data);
    } catch {
      return false;
    }
  });

  const [tasks, dispatch] = React.useReducer(taskReducer, [], () => {
    const data = localStorage.getItem(tk);
    if (!data) return [];
    try {
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useLocalStorage(tk, tasks);
  useLocalStorage(dk, isDark);

  const toggleDark = () => setIsDark(!isDark);

  return (
    <DarkContext value={{ isDark, toggleDark }}>
      <TasksContext value={{ tasks, dispatch }}>
        <main
          className={`flex min-h-dvh flex-col px-4 pt-32 pb-8 sm:px-8 sm:pt-20 ${isDark ? "bg-graphite text-mist-blue" : "bg-oat-cream text-coffee-blue"}`}
        >
          <NavBar />
          <div className="flex-1 min-h-0">
            <Outlet />
          </div>
        </main>
      </TasksContext>
    </DarkContext>
  );
}
