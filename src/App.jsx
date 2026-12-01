import { Outlet } from "react-router";
import { NavBar } from "./components/NavBar";
import React from "react";
import { DarkContext } from "./context/DarkContext";

export default function App() {
  const [isDark, setIsDark] = React.useState(false);
  const toggleDark = () => setIsDark(!isDark);
  return (
    <DarkContext value={{ isDark, toggleDark }}>
      <main
        className={`min-h-screen p-8 ${isDark ? "bg-slate-800" : "bg-slate-200"}`}
      >
        <NavBar />
        <Outlet />
      </main>
    </DarkContext>
  );
}
