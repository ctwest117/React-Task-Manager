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
    navigate(-1);
  };
  window.time = time;
  return (
    <div className="flex w-full">
      <form
        className="flex flex-col gap-3 text-slate-950 grow"
        onSubmit={handleSubmit}
      >
        <h1 className={isDark ? "text-mist-blue" : "text-coffee-blue"}>
          New Task
        </h1>
        <label
          htmlFor="title"
          className={isDark ? "text-mist-blue" : "text-coffee-blue"}
        >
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
        <label
          htmlFor="dueDateTime"
          className={isDark ? "text-mist-blue" : "text-coffee-blue"}
        >
          Due Date
        </label>
        <div id="dueDateTime" className="w-full flex gap-1">
          <input
            value={newTask.dueDate}
            id="dueDate"
            className="bg-slate-100 rounded py-1 px-2 grow"
            type="date"
            onChange={(e) => handleChange("dueDate", e.target.value)}
          />
          <input
            value={newTask.dueTime}
            id="dueTime"
            type="time"
            className="bg-slate-100 rounded py-1 px-2 grow"
            onChange={(e) => handleChange("dueTime", e.target.value)}
          />
        </div>
        <label
          htmlFor="priority"
          className={isDark ? "text-mist-blue" : "text-coffee-blue"}
        >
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
        <label
          htmlFor="tag"
          className={isDark ? "text-mist-blue" : "text-coffee-blue"}
        >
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
            className={`rounded p-1 text-graphite priority-slider ${isDark ? "bg-coral-pink" : "bg-tangerine"}`}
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
        <label
          htmlFor="notes"
          className={isDark ? "text-mist-blue" : "text-coffee-blue"}
        >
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
