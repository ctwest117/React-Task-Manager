import { useState } from "react";
import { TagsList } from "./TagsList";

export function SearchBar({ filters, setFilters }) {
  const [curTag, setCurTag] = useState("");
  const { query, tags, priority, sort } = filters;
  const handleChange = (val, key) => {
    setFilters({ ...filters, [key]: val });
  };
  return (
    <div className="flex gap-3">
      <input
        type="text"
        id="query"
        placeholder="Task"
        value={query}
        onChange={(e) => handleChange(e.target.value, "query")}
      />
      <label htmlFor="priority">Priority</label>
      <div id="priority">
        <select
          id="priority_num"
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
          onChange={(e) =>
            handleChange({ ...priority, rel: e.target.value }, "priority")
          }
        >
          <option value="greater"> and up</option>
          <option value="less">and down</option>
          <option value="equals"> exactly </option>
        </select>
      </div>
      <div>
        <input
          type="text"
          id="tags_input"
          value={curTag}
          onChange={(e) => setCurTag(e.target.value)}
        />
        <button
          onClick={() => {
            handleChange([...tags, curTag], "tags");
            setCurTag("");
          }}
        >
          add tag
        </button>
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
      <label htmlFor="sort">Sort by</label>
      <div id="sort">
        <select
          id="sort_order"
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
    </div>
  );
}
