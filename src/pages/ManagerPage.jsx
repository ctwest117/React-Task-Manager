import { useContext } from "react";
import { usePageTitle } from "../hooks/usePageTitle";
import { Tasks } from "../context/TasksContext";
import { TaskForm } from "../components/TaskForm";
import { TaskList } from "../components/TaskList";

export function ManagerPage() {
  const { tasks } = useContext(Tasks);
  usePageTitle("TaskManager");
  return (
    <>
      <div className="flex gap-10">
        <TaskList tasks={tasks} />
        <TaskForm />
      </div>
    </>
  );
}
