import React from "react";
import { Tasks } from "../context/TasksContext";
import { Dark } from "../context/DarkContext";
const initTask = {
  id: 0,
  isDone: false,
  createdDate: "",
  dueDate: "",
  dueTime: "",
  title: "",
  priority: "",
  tags: "",
  notes: "",
};

const formattedTime = () => new Date();
export function TaskForm() {
  const [newTask, setNewTask] = React.useState({ ...initTask });
  const { tasks, dispatch } = React.useContext(Tasks);
  const { isDark } = React.useContext(Dark);
  const handleChange = (key, value) => {
    setNewTask((prev) => ({ ...prev, [key]: value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({
      type: "add_task",
      payload: {
        title: newTask.title,
        priority: newTask.priority,
        notes: newTask.notes,
        dueDate: newTask.dueTime
          ? new Date(`${newTask.dueDate}T${newTask.dueTime}`).toISOString()
          : new Date(newTask.dueDate).toISOString(),
        tags: newTask.tags.split(",").map((t) => t.trim()),
        id: crypto.randomUUID(),
        createdDate: formattedTime(),
        inDone: false,
      },
    });
    setNewTask({ ...initTask });
  };
  window.time = formattedTime;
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
        className="bg-slate-100 rounded py-1 px-2"
        type="text"
        onChange={(e) => handleChange("title", e.target.value)}
        required
      />
      <label htmlFor="dueDate" className={isDark ? "text-slate-200" : ""}>
        Due Date
      </label>
      <input
        value={newTask.dueDate}
        id="dueDate"
        className="bg-slate-100 rounded py-1 px-2"
        type="date"
        onChange={(e) => handleChange("dueDate", e.target.value)}
        required
      />
      <input
        value={newTask.dueTime}
        id="dueTime"
        type="time"
        className="bg-slate-100 rounded py-1 px-2"
        onChange={(e) => handleChange("dueTime", e.target.value)}
      />
      <label htmlFor="priority" className={isDark ? "text-slate-200" : ""}>
        Priority
      </label>
      <input
        value={newTask.priority}
        id="priority"
        className="bg-slate-100 rounded py-1 px-2"
        type="text"
        onChange={(e) => handleChange("priority", e.target.value)}
        required
      />
      <label htmlFor="tags" className={isDark ? "text-slate-200" : ""}>
        Tags --- separate them by a comma
      </label>
      <input
        value={newTask.tags}
        id="tags"
        className="bg-slate-100 rounded py-1 px-2"
        type="text"
        onChange={(e) => handleChange("tags", e.target.value)}
      />
      <label htmlFor="notes" className={isDark ? "text-slate-200" : ""}>
        Notes (Not Required)
      </label>
      <input
        value={newTask.notes}
        id="notes"
        className="bg-slate-100 rounded py-1 px-2"
        type="text"
        onChange={(e) => handleChange("notes", e.target.value)}
      />
      <button type="submit">Submit</button>
      <button onClick={() => console.log(newTask, tasks)}>get time</button>
    </form>
  );
}
