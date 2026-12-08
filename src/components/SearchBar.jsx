import { useContext, useState } from "react";
import { Dark } from "../context/DarkContext";
import { TagsList } from "./TagsList";

export function SearchBar({ filters, setFilters }) {
  const [curTag, setCurTag] = useState("");
  const { isDark } = useContext(Dark);
  const { query, tags, priority, sort } = filters;
  const panelColors = isDark
    ? "border-mist-blue/20 bg-graphite text-mist-blue [color-scheme:dark]"
    : "border-graphite/15 bg-oat-cream text-graphite [color-scheme:light]";
  const focusColor = isDark
    ? "focus-visible:outline-coral-pink"
    : "focus-visible:outline-graphite";
  const controlColors = isDark
    ? "border-mist-blue/35 bg-mist-blue/10 placeholder:text-mist-blue/75"
    : "border-graphite/40 bg-white placeholder:text-graphite/70";
  const buttonColors = isDark
    ? "border-mist-blue/35 hover:bg-mist-blue/10 active:bg-mist-blue/15"
    : "border-graphite/40 hover:bg-graphite/5 active:bg-graphite/10";
  const focusClass = `focus-visible:outline-2 focus-visible:outline-offset-2 ${focusColor}`;
  const controlClass = `h-10 w-full min-w-0 rounded-lg border px-2 text-sm ${controlColors} ${focusClass}`;
  const labelClass = "mb-2 block text-sm font-semibold";
  const handleChange = (val, key) => {
    setFilters({ ...filters, [key]: val });
  };
  return (
    <div
      className={`grid items-start gap-4 rounded-xl border p-4 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.1fr)_minmax(12rem,1.2fr)_minmax(0,1fr)_minmax(7rem,0.7fr)_minmax(14rem,1.4fr)] ${panelColors}`}
    >
      <div className="min-w-0 sm:col-span-2 xl:col-span-1">
        <label htmlFor="query" className={labelClass}>
          Search tasks
        </label>
        <input
          type="text"
          id="query"
          className={controlClass}
          placeholder="Task title"
          value={query}
          onChange={(e) => handleChange(e.target.value, "query")}
        />
      </div>
      <fieldset className="min-w-0">
        <legend className={labelClass}>Priority</legend>
        <div className="grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-2">
          <select
            id="priority_num"
            aria-label="Priority level"
            className={controlClass}
            value={priority.num}
            onChange={(e) =>
              handleChange({ ...priority, num: e.target.value }, "priority")
            }
          >
            <option value={0}>None</option>
            <option value={1}>Very low</option>
            <option value={2}>Low</option>
            <option value={3}>Medium</option>
            <option value={4}>High</option>
            <option value={5}>Very high</option>
          </select>
          <select
            value={priority.rel}
            id="priority_rel"
            aria-label="Priority comparison"
            className={controlClass}
            onChange={(e) =>
              handleChange({ ...priority, rel: e.target.value }, "priority")
            }
          >
            <option value="greater">and up</option>
            <option value="less">and down</option>
            <option value="equals">only</option>
          </select>
        </div>
      </fieldset>
      <div className="min-w-0">
        <label htmlFor="tags_input" className={labelClass}>
          Tags
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            id="tags_input"
            className={controlClass}
            value={curTag}
            onChange={(e) => setCurTag(e.target.value)}
          />
          <button
            type="button"
            className={`h-10 shrink-0 cursor-pointer rounded-lg border px-3 text-sm font-semibold transition-colors ${focusClass} ${buttonColors}`}
            onClick={() => {
              handleChange([...tags, curTag], "tags");
              setCurTag("");
            }}
          >
            Add tag
          </button>
        </div>
        {tags.length > 0 && (
          <div className="mt-2 text-sm [&>ul]:flex-wrap [&_li]:min-w-0 [&_li]:max-w-full [&_li]:break-all">
            <TagsList
              tags={tags}
              handleDel={(tag) =>
                handleChange(
                  tags.filter((t) => t !== tag),
                  "tags",
                )
              }
            />
          </div>
        )}
      </div>
      <div className="min-w-0">
        <label htmlFor="completed" className={labelClass}>
          Completion
        </label>
        <select
          id="completed"
          className={controlClass}
          onChange={(e) => handleChange(e.target.value, "completed")}
        >
          <option value="">All</option>
          <option value="completed">Completed</option>
          <option value="uncomplete">Incomplete</option>
        </select>
      </div>
      <fieldset className="min-w-0">
        <legend className={labelClass}>Sort by</legend>
        <div className="grid grid-cols-2 gap-2">
          <select
            id="sort_order"
            aria-label="Sort field"
            className={controlClass}
            value={sort.order}
            onChange={(e) =>
              handleChange({ ...sort, order: e.target.value }, "sort")
            }
          >
            <option value="created">Date created</option>
            <option value="due">Date due</option>
            <option value="priority">Priority</option>
          </select>
          <select
            id="sort_descending"
            aria-label="Sort direction"
            className={controlClass}
            value={sort.descending}
            onChange={(e) =>
              handleChange(
                { ...sort, descending: e.target.value === "true" },
                "sort",
              )
            }
          >
            <option value={true}>Descending</option>
            <option value={false}>Ascending</option>
          </select>
        </div>
      </fieldset>
    </div>
  );
}
