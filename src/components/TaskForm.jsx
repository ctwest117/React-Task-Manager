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
  const { tasks, dispatch } = React.useContext(Tasks);
  const { isDark } = React.useContext(Dark);
  const formColors = isDark
    ? "border-mist-blue/20 bg-graphite text-mist-blue [color-scheme:dark]"
    : "border-graphite/15 bg-oat-cream text-graphite";
  const focusClass = `focus-visible:outline-2 focus-visible:outline-offset-2 ${isDark ? "focus-visible:outline-coral-pink" : "focus-visible:outline-graphite"}`;
  const fieldClass = `min-w-0 rounded-lg border px-3 py-2 text-sm ${focusClass} ${isDark ? "border-mist-blue/35 bg-mist-blue/10 placeholder:text-mist-blue/75" : "border-graphite/40 bg-white placeholder:text-graphite/70"}`;
  const buttonClass = `cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold text-graphite transition-colors ${focusClass} ${isDark ? "bg-coral-pink hover:bg-coral-pink-hover active:bg-coral-pink-pressed" : "bg-tangerine hover:bg-tangerine-hover active:bg-tangerine-pressed"}`;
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
    <div className="flex w-full flex-col gap-6 sm:flex-row">
      <form
        className={`flex min-w-0 grow flex-col gap-3 rounded-xl border p-4 ${formColors}`}
        onSubmit={handleSubmit}
      >
        <h1 className="text-xl font-semibold">New Task</h1>
        <label htmlFor="title" className="text-sm font-semibold">
          Task Name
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
        <label htmlFor="dueDateTime" className="text-sm font-semibold">
          Due Date
        </label>
        <div id="dueDateTime" className="grid gap-2 md:grid-cols-2">
          <input
            value={newTask.dueDate}
            id="dueDate"
            className={`w-full ${fieldClass}`}
            type="date"
            onChange={(e) => handleChange("dueDate", e.target.value)}
          />
          <input
            value={newTask.dueTime}
            id="dueTime"
            type="time"
            className={`w-full ${fieldClass}`}
            onChange={(e) => handleChange("dueTime", e.target.value)}
          />
        </div>
        <label htmlFor="priority" className="text-sm font-semibold">
          Priority: <span>{priorityLevel(newTask.priority)}</span>
        </label>
        <input
          value={newTask.priority}
          id="priority"
          placeholder="High, medium, or low"
          className={`w-full rounded ${focusClass} ${isDark ? "accent-coral-pink" : "accent-tangerine"}`}
          type="range"
          min={1}
          max={5}
          step={1}
          onChange={(e) => handleChange("priority", e.target.value)}
          required
        />
        <label htmlFor="tag" className="text-sm font-semibold">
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
            className={`shrink-0 ${buttonClass}`}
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
        <TagsList tags={newTask.tags} handleDel={handleDel} />
        <label htmlFor="notes" className="text-sm font-semibold">
          Notes (Not Required)
        </label>
        <input
          value={newTask.notes}
          id="notes"
          placeholder="Pick up milk and eggs"
          className={fieldClass}
          type="text"
          onChange={(e) => handleChange("notes", e.target.value)}
        />
        <button type="submit" className={`self-start ${buttonClass}`}>
          Submit
        </button>
      </form>
      <div
        className="flex flex-col justify-center items-center gap-5 grow"
        onClick={() => {}}
      >
        <h1>Example</h1>
        <TaskCard task={newTask} ex={true} />
      </div>
    </div>
  );
}
