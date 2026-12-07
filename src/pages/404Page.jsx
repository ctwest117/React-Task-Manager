import { useContext } from "react";
import { Link } from "react-router";
import { Dark } from "../context/DarkContext";
import { usePageTitle } from "../hooks/usePageTitle";

export function Page404() {
  const { isDark } = useContext(Dark);
  usePageTitle("Not Found");

  const panelColors = isDark
    ? "border-mist-blue/25 bg-mist-blue/10 text-mist-blue"
    : "border-graphite/20 bg-white/40 text-graphite";
  const linkColors = isDark
    ? "bg-coral-pink hover:bg-coral-pink-hover active:bg-coral-pink-pressed"
    : "bg-tangerine hover:bg-tangerine-hover active:bg-tangerine-pressed";

  return (
    <section
      className={`mx-auto my-6 max-w-xl rounded-2xl border p-6 text-center sm:p-10 ${panelColors}`}
    >
      <h1 className="font-caveat text-4xl font-bold sm:text-5xl">
        404 · Page not found
      </h1>
      <p className="mt-3 leading-relaxed">
        Check the address or use one of the links below.
      </p>
      <nav aria-label="Page recovery" className="mt-6 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="rounded-lg px-4 py-2 font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Go home
        </Link>
        <Link
          to="/tasks"
          className={`rounded-lg px-4 py-2 font-semibold text-graphite transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${linkColors}`}
        >
          Open Tasks
        </Link>
      </nav>
    </section>
  );
}
