import { useContext } from "react";
import { Dark } from "../context/DarkContext";

export function TagsList({ tags, handleDel }) {
  const { isDark } = useContext(Dark);
  const colors = isDark ? "bg-[#394d62] text-mist-blue" : "bg-mist-blue text-graphite";
  const removeColors = isDark
    ? "hover:bg-[#643940] active:bg-[#75454c]"
    : "hover:bg-[#f5dce0] active:bg-[#efc5cb]";

  return (
    <ul className="flex gap-2">
      {tags.map((tag) => (
        <li
          className={`rounded p-1 ${colors} ${handleDel ? `cursor-pointer transition-colors ${removeColors}` : ""}`}
          key={tag}
          onClick={() => handleDel && handleDel(tag)}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
