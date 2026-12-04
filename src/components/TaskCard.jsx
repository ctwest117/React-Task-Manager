import { useContext } from "react";
import { Dark } from "../context/DarkContext";
import { Link } from "react-router";
import { TagsList } from "./TagsList";
import { Tasks } from "../context/TasksContext";
import { type } from "@testing-library/user-event/dist/cjs/utility/type.js";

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
      return "bg-black";
  }
};

export function TaskCard({ task }) {
  const { isDark } = useContext(Dark);
  const { dispatch } = useContext(Tasks);
  const background = isDark ? "bg-graphite" : "bg-oat-cream";
  const accent = isDark ? "bg-coral-pink" : "bg-tangerine";
  const accentColors = `${accent} text-graphite`;
  const { id, title, priority, dueDate, createdDate, tags, notes, isDone } =
    task;

  return (
    <li className={`${background} h-fit flex gap-3 rounded-2xl p-3`}>
      <div
        id="tag"
        className={`${tagColor(Number(priority))} shrink-0 self-stretch w-20 rounded-l-3xl`}
      >
        {priority}
      </div>
      <div id="content" className=" flex grow gap-3 flex-col">
        <div className={`flex justify-between gap-3 ${background}`}>
          <div className=" flex">
            <p>{dueDate}</p>
            <p>hi</p>
          </div>
          <div className=" flex gap-3">
            <Link to={`/tasks/${id}`}>Edit</Link>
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
        </div>
        <div className={`flex flex-col grow ${background} rounded-br-3xl`}>
          <h1>{title}</h1>
          <ul>
            <TagsList tags={tags} />
          </ul>
          <p>Notes: {notes}</p>
        </div>
      </div>
    </li>
  );
}
