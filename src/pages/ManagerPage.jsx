import { useContext } from "react";
import { usePageTitle } from "../hooks/usePageTitle";
import { Tasks } from "../context/TasksContext";
import { TaskForm } from "../components/TaskForm";

export function ManagerPage() {
  const { tasks } = useContext(Tasks);
  usePageTitle("TaskManager");
  return (
    <>
      <div>Manager</div>
      <TaskForm />
      <button onClick={() => console.log(tasks.length)}>here</button>
    </>
  );
}
