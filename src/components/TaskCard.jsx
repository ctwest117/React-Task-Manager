import { useContext } from "react";
import { Dark } from "../context/DarkContext";
import { Link } from "react-router";
import { TagsList } from "./TagsList";
import { Tasks } from "../context/TasksContext";
import { useFormatRemTime } from "../hooks/useFormatRemTime";

const tagColor = (num) => {
  switch (num) {
    case 1:
      return "bg-blue-400";
    case 2:
      return "bg-green-400";
    case 3:
      return "bg-yellow-400";
    case 4:
      return "bg-orange-400";
    case 5:
      return "bg-red-600";
    default:
      return "bg-white";
  }
};

function taskTilt(id) {
  let hash = 0;
  for (const char of String(id)) {
    hash = (Math.imul(hash, 31) + char.charCodeAt(0)) >>> 0;
  }
  return `${(hash % 9) - 4}deg`;
}

const remTime = (startLine, finishLine) =>
  new Date(finishLine).getTime() - new Date(startLine).getTime();

export function TaskCard({ task, ex }) {
  const { isDark } = useContext(Dark);
  const { dispatch } = useContext(Tasks);
  const actionClass =
    "inline-flex items-center cursor-pointer px-2 py-1 text-sm font-bold leading-tight text-graphite focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-graphite";
  const neutralActionClass = `${actionClass} underline hover:text-blue-800`;
  const accentColors = isDark
    ? "bg-coral-pink hover:bg-coral-pink-hover"
    : "bg-tangerine hover:bg-tangerine-hover";
  const { id, title, priority, dueDate, createdDate, tags, notes, isDone } =
    task;

  return (
    <li
      style={{ "--tilt": taskTilt(id) }}
      onAnimationStart={() => console.log("test")}
      className={`font-caveat aspect-square flex flex-col gap-2 justify-between p-3 text-black cursor-pointer rotate-(--tilt) hover:rotate-0 transition-transform hover:scale-110 relative before:shadow before:shadow-black
      before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:content-[''] before:bg-linear-to-b before:to-white/20 before:from-black/20  ${isDone ? "bg-amber-100" : tagColor(Number(priority))}`}
    >
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm leading-tight">
        <p>Created: {new Date(createdDate).toLocaleDateString()}</p>
        <p>Due: {new Date(dueDate).toLocaleDateString()}</p>
      </div>
      <p className="text-sm font-semibold">
        {isDone ? "Completed" : useFormatRemTime(remTime(Date.now(), dueDate))}
      </p>

      <div className="flex min-w-0 grow flex-col gap-2">
        <h1
          className={`text-2xl leading-tight font-bold wrap-anywhere ${isDone ? "line-through" : "underline"}`}
        >
          {title}
        </h1>
        <div className="flex text-sm [&>ul]:flex-wrap [&_li]:wrap-anywhere [&_li]:max-w-full">
          <ul className={`flex gap-2 `}>
            <li>Tags:</li>
            {tags.map((t) => (
              <li key={t} className={`underline p-1 ${accentColors}`}>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="wrap-anywhere">Notes: {notes}</p>
      </div>
      <div className="flex flex-wrap justify-end gap-2">
        {ex ? (
          <button id="edit" type="button" className={neutralActionClass}>
            Edit
          </button>
        ) : (
          <Link id="edit" to={`/tasks/${id}`} className={neutralActionClass}>
            Edit
          </Link>
        )}
        <button
          id="delete_button"
          className={`${actionClass} ${accentColors}`}
          onClick={() => dispatch({ type: "remove_task", payload: id })}
        >
          Delete
        </button>
        <button
          id="complete_button"
          className={neutralActionClass}
          onClick={() =>
            dispatch({
              type: "edit_task",
              payload: { ...task, isDone: !isDone },
            })
          }
        >
          {isDone ? "Reopen" : "Complete"}
        </button>
      </div>
    </li>
  );
}
