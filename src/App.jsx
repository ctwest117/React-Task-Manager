import { Outlet } from "react-router";
import { NavBar } from "./components/NavBar";
import React from "react";
import { DarkContext } from "./context/DarkContext";
import { save } from "./effects/saveState";

const dk = "DARKTHEME_KEY";
const tk = "TASK_KEYS";

export default function App() {
  const [isDark, setIsDark] = React.useState(() => {
    const data = localStorage.getItem(dk);
    if (!data) return false;
    try {
      return JSON.stringify(data);
    } catch {
      return false;
    }
  });

  save(dk, isDark);
  const toggleDark = () => setIsDark(!isDark);
  return (
    <DarkContext value={{ isDark, toggleDark }}>
      <main
        className={`min-h-screen p-8 ${isDark ? "bg-slate-800 text-amber-50" : "bg-slate-200 text-slate-950"}`}
      >
        <NavBar />
        <Outlet />
      </main>
    </DarkContext>
  );
}
