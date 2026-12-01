import { NavLink } from "react-router";
import { useContext } from "react";
import { Dark } from "../context/DarkContext";

export function NavBar() {
  const { isDark, toggleDark } = useContext(Dark);
  const navLinkClass = ({ isActive }) =>
    `rounded-sm px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
      isActive
        ? "bg-amber-400 text-slate-900"
        : "text-slate-300 hover:bg-slate-700 hover:text-amber-400"
    }`;
  return (
    <nav className="flex justify-between">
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
      <button onClick={toggleDark}>{isDark ? "light" : "dark"}</button>
    </nav>
  );
}
