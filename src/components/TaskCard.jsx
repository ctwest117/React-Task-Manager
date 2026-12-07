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
  const background = isDark ? "bg-graphite" : "bg-oat-cream";
  const accentColors = `${isDark ? "bg-coral-pink" : "bg-tangerine"} text-graphite`;
  const { id, title, priority, dueDate, createdDate, tags, notes, isDone } =
    task;

  return (
    <li
      style={{ "--tilt": taskTilt(id) }}
      onAnimationStart={() => console.log("test")}
      className={`font-caveat aspect-square max-w-fit flex flex-col gap-2  p-3 text-black cursor-pointer rotate-(--tilt) hover:rotate-0 transition-transform hover:scale-110 relative shadow shadow-black
      before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:content-[''] before:bg-linear-to-b before:to-white/20 before:from-black/20  ${tagColor(Number(priority))}`}
    >
      <div className=" flex gap-1">
        <p>Created: {new Date(createdDate).toLocaleDateString()}</p>
        <p>Due: {new Date(dueDate).toLocaleDateString()}</p>
      </div>
      <p>{useFormatRemTime(remTime(Date.now(), dueDate))}</p>

      <div className={`flex flex-col grow  rounded-br-3xl`}>
        <h1>{title}</h1>
        <ul>
          <TagsList tags={tags} />
        </ul>
        <p>Notes: {notes}</p>
      </div>
      <div className=" flex gap-3">
        <button type="button">
          {ex ? <div>Edit</div> : <Link to={`/tasks/${id}`}>Edit</Link>}
        </button>
        <button
          className={accentColors}
          onClick={() => dispatch({ type: "remove_task", payload: id })}
        >
          Delete
        </button>
        <button
          className={accentColors}
          onClick={() =>
            dispatch({
              type: "edit_task",
              payload: { ...task, isDone: !isDone },
            })
          }
        >
          {isDone ? "Completed" : "not done"}
        </button>
      </div>
    </li>
  );
}
