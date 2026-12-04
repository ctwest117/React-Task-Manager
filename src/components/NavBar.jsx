import { NavLink } from "react-router";
import { useContext } from "react";
import { Dark } from "../context/DarkContext";
import { hover } from "@testing-library/user-event/dist/cjs/convenience/hover.js";

export function NavBar() {
  const { isDark, toggleDark } = useContext(Dark);
  const linkText = isDark ? "text-mist-blue" : "text-coffee-blue";
  const activeColors = isDark ? "bg-coral-pink" : "bg-tangerine";
  const interactionColors = isDark
    ? "hover:bg-coral-pink focus-visible:outline-coral-pink"
    : "hover:bg-tangerine focus-visible:outline-tangerine";
  const navLinkClass = ({ isActive }) =>
    `rounded-sm px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${interactionColors} ${
      isActive
        ? `${activeColors} text-graphite`
        : `${linkText} hover:text-graphite`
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
              ? "group-hover:[text-shadow:0_0_8px_var(--color-coral-pink)]"
              : "group-hover:[text-shadow:0_0_8px_var(--color-tangerine)]"
          } */`}
        >
          {isDark ? "☀️" : "🌙"}
        </span>
      </button>
    </nav>
  );
}
