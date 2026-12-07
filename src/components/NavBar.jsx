import { useContext } from "react";
import { NavLink } from "react-router";
import { Dark } from "../context/DarkContext";

export function NavBar() {
  const { isDark, toggleDark } = useContext(Dark);
  const barColors = isDark
    ? "border-mist-blue/20 bg-graphite text-mist-blue"
    : "border-graphite/15 bg-oat-cream text-graphite";
  const activeColor = isDark ? "bg-coral-pink" : "bg-tangerine";
  const interactionColors = isDark
    ? "hover:bg-coral-pink-hover active:bg-coral-pink-pressed focus-visible:outline-coral-pink"
    : "hover:bg-tangerine-hover active:bg-tangerine-pressed focus-visible:outline-graphite";
  const navLinkClass = ({ isActive }) =>
    `inline-flex rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${interactionColors} ${isActive ? `${activeColor} text-graphite` : "hover:text-graphite active:text-graphite"}`;

  return (
    <nav
      aria-label="Primary"
      className={`fixed inset-x-0 top-0 z-50 border-b shadow-sm ${barColors}`}
    >
      <div className="mx-auto grid h-28 max-w-6xl grid-cols-[1fr_auto] items-center gap-x-2 px-4 sm:h-16 sm:grid-cols-[1fr_auto_1fr] sm:px-8">
        <NavLink
          to="/"
          className="col-start-1 row-start-1 justify-self-start rounded font-caveat text-2xl leading-none font-bold focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-3xl"
        >
          TaskManager
        </NavLink>
        <ul className="col-span-2 row-start-2 flex justify-center gap-1 sm:col-span-1 sm:col-start-2 sm:row-start-1">
          <li>
            <NavLink to="/" end className={navLinkClass}>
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
        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          onClick={toggleDark}
          className="col-start-2 row-start-1 inline-flex cursor-pointer items-center gap-2 justify-self-end rounded-lg p-2 text-sm font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 sm:col-start-3"
        >
          Dark mode
          <span
            aria-hidden="true"
            className={`relative h-5 w-9 rounded-full transition-colors ${isDark ? "bg-coral-pink" : "bg-graphite/60"}`}
          >
            <span
              className={`absolute top-0.5 left-0.5 size-4 rounded-full transition-transform ${isDark ? "translate-x-4 bg-graphite" : "bg-white"}`}
            />
          </span>
        </button>
      </div>
    </nav>
  );
}
