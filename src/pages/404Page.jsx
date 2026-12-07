import { useContext } from "react";
import { Link } from "react-router";
import { Dark } from "../context/DarkContext";
import { usePageTitle } from "../hooks/usePageTitle";

export function Page404() {
  const { isDark } = useContext(Dark);
  usePageTitle("Not Found");

  const pageColors = isDark ? "text-mist-blue" : "text-graphite";
  const ruleColor = isDark ? "bg-coral-pink" : "bg-tangerine";
  const linkColors = isDark
    ? "bg-coral-pink hover:bg-coral-pink-hover active:bg-coral-pink-pressed"
    : "bg-tangerine hover:bg-tangerine-hover active:bg-tangerine-pressed";

  return (
    <section className={`mx-auto max-w-3xl py-8 sm:py-12 ${pageColors}`}>
      <p className="mb-2 text-sm font-semibold tabular-nums">404</p>
      <h1 className="font-caveat text-4xl leading-none font-semibold sm:text-5xl">
        Page not found
      </h1>
      <div aria-hidden="true" className={`mt-4 h-1 w-12 rounded-full ${ruleColor}`} />
      <p className="mt-4 max-w-prose text-lg leading-relaxed">
        Check the address or return to your task board.
      </p>
      <nav aria-label="Page recovery" className="mt-8 flex flex-wrap items-center gap-4">
        <Link
          to="/tasks"
          className={`rounded-lg px-4 py-2 font-semibold text-graphite transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${linkColors}`}
        >
          Open task board
        </Link>
        <Link
          to="/"
          className="rounded-lg px-4 py-2 font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Go home
        </Link>
      </nav>
    </section>
  );
}
