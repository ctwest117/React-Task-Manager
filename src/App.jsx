import { Outlet } from "react-router";
import { NavBar } from "./components/NavBar";

export default function App() {
  return (
    <main className="min-h-screen p-8 bg-[#444]">
      <NavBar />
      <h1 className="text-2xl font-semibold">React + Vite</h1>
      <Outlet />
    </main>
  );
}
