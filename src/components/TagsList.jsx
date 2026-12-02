export function TagsList({ tags, handleDel }) {
  return (
    <ul className="flex gap-2">
      {tags.map((tag) => (
        <li
          className={`bg-sky-100 ${handleDel && "hover:bg-rose-400"} cursor-pointer p-1 rounded`}
          key={tag}
          onClick={() => handleDel && handleDel(tag)}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
