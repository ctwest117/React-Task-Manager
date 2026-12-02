import { useContext } from "react";
import { changeTitle } from "../effects/changeTitle";
import { Tasks } from "../context/TasksContext";
import { TaskForm } from "../components/TaskForm";

export function ManagerPage() {
  const { tasks } = useContext(Tasks);
  changeTitle("TaskManager");
  return (
    <>
      <div>Manager</div>
      <TaskForm />
      <button onClick={() => console.log(tasks.length)}>here</button>
    </>
  );
}
