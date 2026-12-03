import { NavLink } from "react-router";
import { useContext } from "react";
import { Dark } from "../context/DarkContext";
import { hover } from "@testing-library/user-event/dist/cjs/convenience/hover.js";

export function NavBar() {
  const { isDark, toggleDark } = useContext(Dark);
  const navLinkClass = ({ isActive }) =>
    `rounded-sm px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
      isActive
        ? "bg-amber-400 text-slate-900"
        : `${isDark ? "text-slate-300" : "text-slate-800"}  hover:bg-slate-700 hover:text-amber-400`
    }`;
  return (
    <nav className={`w-full flex  justify-between`}>
      <div>TaskManager</div>
      <ul className="flex">
        <li>
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/tasks" className={navLinkClass}>
            Tasks
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
        </li>
      </ul>
      <button className="group" onClick={toggleDark}>
        <span
          className={`hover:text-shadow-3xl /* ${
            isDark
              ? "group-hover:[text-shadow:0_0_8px_#fef3c7]"
              : "group-hover:[text-shadow:0_0_8px_#000]"
          } */`}
        >
          {isDark ? "☀️" : "🌙"}
        </span>
      </button>
    </nav>
  );
}
