import React from "react";
import { Tasks } from "../context/TasksContext";
import { Dark } from "../context/DarkContext";
import { TagsList } from "./TagsList";

const initTask = {
  id: 0,
  isDone: false,
  createdDate: "",
  dueDate: "",
  dueTime: "",
  title: "",
  priority: 1,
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
  const [newTask, setNewTask] = React.useState(() => {
    if (editedTask) {
      const dueArr = editedTask.dueDate.split(/[TZ]/);
      return { ...editedTask, dueDate: dueArr[0], dueTime: dueArr[1] ?? "" };
    }
    return { ...initTask };
  });
  const { tasks, dispatch } = React.useContext(Tasks);
  const { isDark } = React.useContext(Dark);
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
        inDone: editedTask ? editedTask.isDone : newTask.isDone,
      },
    });
    if (!editedTask) setNewTask({ ...initTask });
  };
  window.time = time;
  return (
    <form
      className="w-[50%] flex flex-col gap-3 text-slate-950"
      onSubmit={handleSubmit}
    >
      <h1 className={isDark ? "text-slate-200" : ""}>New Task</h1>
      <label htmlFor="title" className={isDark ? "text-slate-200" : ""}>
        Task Name
      </label>
      <input
        value={newTask.title}
        id="title"
        placeholder="Buy groceries"
        className="bg-slate-100 rounded py-1 px-2"
        type="text"
        onChange={(e) => handleChange("title", e.target.value)}
        required
      />
      <label htmlFor="dueDateTime" className={isDark ? "text-slate-200" : ""}>
        Due Date
      </label>
      <div id="dueDateTime" className="w-full flex gap-1">
        <input
          value={newTask.dueDate}
          id="dueDate"
          className="bg-slate-100 rounded py-1 px-2 grow"
          type="date"
          onChange={(e) => handleChange("dueDate", e.target.value)}
          required
        />
        <input
          value={newTask.dueTime}
          id="dueTime"
          type="time"
          className="bg-slate-100 rounded py-1 px-2 grow"
          onChange={(e) => handleChange("dueTime", e.target.value)}
        />
      </div>
      <label htmlFor="priority" className={isDark ? "text-slate-200" : ""}>
        Priority: <span>{priorityLevel(newTask.priority)}</span>
      </label>
      <input
        value={newTask.priority}
        id="priority"
        placeholder="High, medium, or low"
        className=" bg-slate-100 rounded py-1 px-2"
        type="range"
        min={1}
        max={5}
        step={1}
        onChange={(e) => handleChange("priority", e.target.value)}
        required
      />
      <label htmlFor="tag" className={isDark ? "text-slate-200" : ""}>
        Tags
      </label>
      <div className="flex gap-2">
        <input
          value={newTask.tag}
          id="tag"
          placeholder="errands, home"
          className="bg-slate-100 rounded py-1 px-2"
          type="text"
          onChange={(e) => handleChange("tag", e.target.value)}
        />
        <button
          type="button"
          className="rounded p-1 bg-amber-50 priority-slider"
          onClick={() => {
            if (newTask.tags.some((t) => t === newTask.tag) || !newTask.tag)
              return;
            handleChange("tags", [...newTask.tags, newTask.tag]);
            handleChange("tag", "");
          }}
        >
          add tag+
        </button>
      </div>
      <TagsList tags={newTask.tags} handleDel={handleDel} />
      <label htmlFor="notes" className={isDark ? "text-slate-200" : ""}>
        Notes (Not Required)
      </label>
      <input
        value={newTask.notes}
        id="notes"
        placeholder="Pick up milk and eggs"
        className="bg-slate-100 rounded py-1 px-2"
        type="text"
        onChange={(e) => handleChange("notes", e.target.value)}
      />
      <button type="submit">Submit</button>
      <button type="button" onClick={() => console.log(newTask, tasks)}>
        get time
      </button>
    </form>
  );
}
