import { useContext } from "react";
import { Link } from "react-router";
import { Dark } from "../context/DarkContext";
import { usePageTitle } from "../hooks/usePageTitle";

export function AboutPage() {
  const { isDark } = useContext(Dark);
  usePageTitle("About");

  const pageColors = isDark
    ? "text-mist-blue"
    : "text-graphite";
  const dividerColor = isDark ? "divide-mist-blue/20" : "divide-graphite/15";
  const ruleColor = isDark ? "bg-coral-pink" : "bg-tangerine";
  const linkColors = isDark
    ? "bg-coral-pink hover:bg-coral-pink-hover active:bg-coral-pink-pressed"
    : "bg-tangerine hover:bg-tangerine-hover active:bg-tangerine-pressed";

  return (
    <article className={`mx-auto max-w-3xl py-8 sm:py-12 ${pageColors}`}>
      <header className="max-w-prose">
        <h1 className="font-caveat text-4xl leading-none font-semibold sm:text-5xl">
          About TaskManager
        </h1>
        <div aria-hidden="true" className={`mt-4 h-1 w-12 rounded-full ${ruleColor}`} />
        <p className="mt-4 text-lg leading-relaxed">
          Keep your to-dos on a board of sticky notes. Add a priority, due date,
          tags, or notes to each task so you can see what needs your attention.
        </p>
      </header>

      <div className={`mt-8 max-w-prose divide-y ${dividerColor}`}>
        <section className="pb-5">
          <h2 className="text-lg font-semibold">Find the task you need</h2>
          <p className="mt-2 leading-relaxed">
            Search by title, filter by tag, priority, or completion, and sort by
            creation date, due date, or priority. Edit tasks or mark them
            complete right from their cards.
          </p>
        </section>

        <section className="pt-5">
          <h2 className="text-lg font-semibold">Saved in this browser</h2>
          <p className="mt-2 leading-relaxed">
            Your tasks and theme preference are saved in this browser so you can
            pick up where you left off.
          </p>
        </section>
      </div>

      <Link
        to="/tasks"
        className={`mt-8 inline-flex rounded-lg px-4 py-2 font-semibold text-graphite transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${linkColors}`}
      >
        Open task board
      </Link>
    </article>
  );
}
