import { useContext } from "react";
import { changeTitle } from "../effects/changeTitle";
import { Tasks } from "../context/TasksContext";

export function ManagerPage() {
  const { tasks } = useContext(Tasks);
  changeTitle("TaskManager");
  return (
    <>
      <div>Manager</div>
      <button onClick={() => console.log(tasks.length)}>here</button>
    </>
  );
}
