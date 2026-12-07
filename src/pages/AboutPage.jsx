import { useContext } from "react";
import { Link } from "react-router";
import { Dark } from "../context/DarkContext";
import { usePageTitle } from "../hooks/usePageTitle";

export function AboutPage() {
  const { isDark } = useContext(Dark);
  usePageTitle("About");

  const panelColors = isDark
    ? "border-mist-blue/25 bg-mist-blue/10 text-mist-blue"
    : "border-graphite/20 bg-white/40 text-graphite";
  const linkColors = isDark
    ? "bg-coral-pink hover:bg-coral-pink-hover active:bg-coral-pink-pressed"
    : "bg-tangerine hover:bg-tangerine-hover active:bg-tangerine-pressed";

  return (
    <article className={`mx-auto my-6 max-w-3xl rounded-2xl border p-6 sm:p-10 ${panelColors}`}>
      <h1 className="font-caveat text-4xl font-bold sm:text-5xl">
        About TaskManager
      </h1>
      <p className="mt-3 leading-relaxed">
        TaskManager keeps your to-dos on a board of sticky-note cards. Give each
        task a priority, due date, tags, and notes so you can see what needs your
        attention.
      </p>

      <section className="mt-7">
        <h2 className="text-lg font-semibold">Find the task you need</h2>
        <p className="mt-2 leading-relaxed">
          Search by title, filter by tag or priority, and sort by creation date,
          due date, or priority. Edit tasks or mark them complete from their cards.
        </p>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">Saved in this browser</h2>
        <p className="mt-2 leading-relaxed">
          Your tasks and light or dark mode preference are saved in this browser
          so you can pick up where you left off.
        </p>
      </section>

      <Link
        to="/tasks"
        className={`mt-8 inline-flex rounded-lg px-4 py-2 font-semibold text-graphite transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${linkColors}`}
      >
        Open Tasks
      </Link>
    </article>
  );
}
