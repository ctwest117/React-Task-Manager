import React from "react";
import { Tasks } from "../context/TasksContext";
import { Dark } from "../context/DarkContext";
import { TagsList } from "./TagsList";
import { useNavigate } from "react-router";
import { TaskCard } from "./TaskCard";

const initTask = {
  id: 0,
  isDone: false,
  createdDate: new Date().toISOString,
  dueDate: "",
  dueTime: "",
  title: "",
  priority: 3,
  tag: "",
  tags: [],
  notes: "",
};

const priorityLevel = (prior) => {
  switch (prior) {
    case "1":
      return "very low";
    case "2":
      return "low";
    case "3":
      return "medium";
    case "4":
      return "high";
    case "5":
      return "very high";
    default:
      return;
  }
};
const time = () => new Date();

export function TaskForm({ editedTask }) {
  const navigate = useNavigate();
  const [newTask, setNewTask] = React.useState(() => {
    if (editedTask) {
      const dueArr = editedTask.dueDate.split(/[TZ]/);
      return {
        ...initTask,
        ...editedTask,
        dueDate: dueArr[0],
        dueTime: dueArr[1],
      };
    }
    return { ...initTask };
  });
  const { dispatch } = React.useContext(Tasks);
  const { isDark } = React.useContext(Dark);
  const formColors = isDark
    ? "border-mist-blue/20 bg-graphite text-mist-blue [color-scheme:dark]"
    : "border-graphite/15 bg-oat-cream text-graphite";
  const focusClass = `focus-visible:outline-2 focus-visible:outline-offset-2 ${isDark ? "focus-visible:outline-coral-pink" : "focus-visible:outline-graphite"}`;
  const fieldClass = `min-w-0 rounded-lg border px-3 py-2 text-sm ${focusClass} ${isDark ? "border-mist-blue/35 bg-mist-blue/10 placeholder:text-mist-blue/75" : "border-graphite/40 bg-white placeholder:text-graphite/70"}`;
  const buttonClass = `cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${focusClass}`;
  const saveColors = isDark
    ? "bg-coral-pink hover:bg-coral-pink-hover active:bg-coral-pink-pressed"
    : "bg-tangerine hover:bg-tangerine-hover active:bg-tangerine-pressed";
  const tagButtonColors = isDark
    ? "border-mist-blue/35 hover:bg-mist-blue/10"
    : "border-graphite/40 hover:bg-graphite/5";
  const labelClass = "block text-sm font-semibold";
  const ruleColor = isDark ? "bg-coral-pink" : "bg-tangerine";
  const handleChange = (key, value) => {
    setNewTask((prev) => ({ ...prev, [key]: value }));
  };
  const handleDel = (tag) => {
    handleChange("tags", [...newTask.tags.filter((t) => t !== tag)]);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({
      type: editedTask ? "edit_task" : "add_task",
      payload: {
        title: newTask.title,
        priority: newTask.priority,
        notes: newTask.notes,
        dueDate: newTask.dueTime
          ? new Date(`${newTask.dueDate}T${newTask.dueTime}`).toISOString()
          : new Date(newTask.dueDate).toISOString(),
        tags: [...newTask.tags],
        id: editedTask ? editedTask.id : crypto.randomUUID(),
        createdDate: editedTask ? editedTask.createdDate : time(),
        isDone: editedTask ? editedTask.isDone : newTask.isDone,
      },
    });
    navigate(-1);
  };
  window.time = time;
  return (
    <div className="mx-auto grid w-full max-w-5xl items-start gap-8 py-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <form
        className={`grid min-w-0 gap-5 rounded-xl border p-4 sm:p-6 ${formColors}`}
        onSubmit={handleSubmit}
      >
        <header>
          <h1 className="font-caveat text-4xl leading-none font-semibold">
            {editedTask ? "Edit task" : "New task"}
          </h1>
          <div
            aria-hidden="true"
            className={`mt-3 h-1 w-12 rounded-full ${ruleColor}`}
          />
        </header>
        <div className="grid gap-2">
          <label htmlFor="title" className={labelClass}>
            Task name
          </label>
          <input
            value={newTask.title}
            id="title"
            placeholder="Buy groceries"
            className={fieldClass}
            type="text"
            onChange={(e) => handleChange("title", e.target.value)}
            required
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid min-w-0 gap-2">
            <label htmlFor="dueDate" className={labelClass}>
              Due date
            </label>
            <input
              value={newTask.dueDate}
              id="dueDate"
              className={`w-full ${fieldClass}`}
              type="date"
              onChange={(e) => handleChange("dueDate", e.target.value)}
              required
            />
          </div>
          <div className="grid min-w-0 gap-2">
            <label htmlFor="dueTime" className={labelClass}>
              Due time (optional)
            </label>
            <input
              value={newTask.dueTime}
              id="dueTime"
              type="time"
              className={`w-full ${fieldClass}`}
              onChange={(e) => handleChange("dueTime", e.target.value)}
            />
          </div>
        </div>
        <div className="grid gap-2">
          <label
            htmlFor="priority"
            className="flex items-baseline justify-between gap-2 text-sm font-semibold"
          >
            Priority
          </label>
          <span className="font-normal">
            {priorityLevel(String(newTask.priority))}
          </span>
          <input
            value={newTask.priority}
            id="priority"
            className={`w-full rounded ${focusClass} ${isDark ? "accent-coral-pink" : "accent-tangerine"}`}
            type="range"
            min={1}
            max={5}
            step={1}
            onChange={(e) => handleChange("priority", e.target.value)}
            required
          />
        </div>
        <div className="grid gap-2">
          <label htmlFor="tag" className={labelClass}>
            Tags
          </label>
          <div className="flex gap-2">
            <input
              value={newTask.tag}
              id="tag"
              placeholder="errands, home"
              className={`flex-1 ${fieldClass}`}
              type="text"
              onChange={(e) => handleChange("tag", e.target.value)}
            />
            <button
              type="button"
              className={`shrink-0 border ${buttonClass} ${tagButtonColors}`}
              onClick={() => {
                if (newTask.tags.some((t) => t === newTask.tag) || !newTask.tag)
                  return;
                handleChange("tags", [...newTask.tags, newTask.tag]);
                handleChange("tag", "");
              }}
            >
              Add tag
            </button>
          </div>
          {newTask.tags.length > 0 && (
            <div className="[&>ul]:flex-wrap [&_li]:max-w-full [&_li]:wrap-anywhere">
              <TagsList tags={newTask.tags} handleDel={handleDel} />
            </div>
          )}
        </div>
        <div className="grid gap-2">
          <label htmlFor="notes" className={labelClass}>
            Notes (optional)
          </label>
          <input
            value={newTask.notes}
            id="notes"
            placeholder="Pick up milk and eggs"
            className={fieldClass}
            type="text"
            onChange={(e) => handleChange("notes", e.target.value)}
          />
        </div>
        <button
          type="submit"
          className={`justify-self-start text-graphite ${buttonClass} ${saveColors}`}
        >
          {editedTask ? "Save changes" : "Create task"}
        </button>
      </form>
      <section aria-labelledby="task-preview" className="grid min-w-0 gap-4">
        <h2 id="task-preview" className="font-caveat text-2xl font-semibold">
          Live preview
        </h2>
        <ul className="mx-auto w-full max-w-80 px-2">
          <TaskCard task={newTask} ex={true} />
        </ul>
      </section>
    </div>
  );
}
