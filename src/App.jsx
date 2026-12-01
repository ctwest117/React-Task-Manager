import { Outlet } from "react-router";
import { NavBar } from "./components/NavBar";
import React from "react";
import { DarkContext } from "./context/DarkContext";

export default function App() {
  const [isDark, setIsDark] = React.useState(false);
  return (
    <DarkContext value={{ isDark, setIsDark }}>
      <main className="min-h-screen p-8 bg-[#444]">
        <NavBar />
        <h1 className="text-2xl font-semibold">React + Vite</h1>
        <Outlet />
      </main>
    </DarkContext>
  );
}
