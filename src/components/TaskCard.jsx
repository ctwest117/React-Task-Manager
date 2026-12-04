import { useContext } from "react";
import { Dark } from "../context/DarkContext";
import { Link } from "react-router";
import { TagsList } from "./TagsList";
export function TaskCard({ task }) {
  const { isDark } = useContext(Dark);
  const background = isDark ? "bg-graphite" : "bg-oat-cream";
  const accent = isDark ? "bg-coral-pink" : "bg-tangerine";
  const accentColors = `${accent} text-graphite`;
  const { id, title, priority, dueDate, createdDate, tags, notes, inDone } =
    task;
  return (
    <li className={`${background} h-fit flex gap-3 rounded-2xl p-3`}>
      <div
        id="tag"
        className={`${accentColors} shrink-0 self-stretch w-20 rounded-l-3xl`}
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
            <Link>Edit</Link>
            <button className={accentColors}>Delete</button>
            <button className={accentColors}>Completed</button>
          </div>
        </div>
        <div className={`flex flex-col grow ${background} rounded-br-3xl`}>
          <h1>{title}</h1>
          <ul>
            <TagsList tags={tags} />
          </ul>
          <p>{notes}</p>
        </div>
      </div>
    </li>
  );
}
