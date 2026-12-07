import { useContext } from "react";
import { Link } from "react-router";
import { TaskList } from "../components/TaskList";
import { Dark } from "../context/DarkContext";
import { Tasks } from "../context/TasksContext";
import { usePageTitle } from "../hooks/usePageTitle";

export function HomePage() {
  const { isDark } = useContext(Dark);
  const { tasks } = useContext(Tasks);
  usePageTitle("Home");

  const dueSoon = tasks
    .filter((task) => {
      const isDone = task.isDone;
      return (
        !isDone && task.dueDate && Number.isFinite(Date.parse(task.dueDate))
      );
    })
    .sort((a, b) => Date.parse(a.dueDate) - Date.parse(b.dueDate))
    .slice(0, 4);

  const topPriority = tasks
    .filter((t) => !t.isDone)
    .sort((a, b) => {
      const res = Number(b.priority) - Number(a.priority);
      return res !== 0 ? res : Date.parse(a.dueDate) - Date.parse(b.dueDate);
    })
    .slice(0, 4);

  const accent = isDark
    ? "bg-coral-pink hover:bg-coral-pink-hover active:bg-coral-pink-pressed"
    : "bg-tangerine hover:bg-tangerine-hover active:bg-tangerine-pressed";

  return (
    <div className="mx-auto max-w-5xl py-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-caveat text-5xl font-bold">TaskManager</h1>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/tasks/new"
            className={`rounded-lg px-4 py-2 font-semibold text-graphite transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${accent}`}
          >
            New Task
          </Link>
          <Link
            to="/tasks"
            className="rounded-lg px-4 py-2 font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Open Tasks
          </Link>
        </div>
      </header>

      <section aria-labelledby="due-soon" className="mt-8">
        <h2 id="due-soon" className="font-caveat text-3xl font-bold">
          Due soon
        </h2>
        {tasks.length === 0 ? (
          <p className="mt-2">
            Your task board is empty.{" "}
            <Link to="/tasks/new" className="underline underline-offset-4">
              Create your first task
            </Link>
            .
          </p>
        ) : dueSoon.length === 0 ? (
          <p className="mt-2">No incomplete tasks have a due date.</p>
        ) : (
          <TaskList tasks={dueSoon} />
        )}
      </section>
      <section aria-labelledby="top-priority" className="mt-8">
        <h2 id="top-priority" className="font-caveat text-3xl font-bold">
          Top priority
        </h2>
        {tasks.length === 0 ? (
          <p className="mt-2">
            Your task board is empty.{" "}
            <Link to="/tasks/new" className="underline underline-offset-4">
              Create your first task
            </Link>
            .
          </p>
        ) : topPriority.length === 0 ? (
          <p className="mt-2">No incomplete tasks have a due date.</p>
        ) : (
          <TaskList tasks={topPriority} />
        )}
      </section>
    </div>
  );
}
