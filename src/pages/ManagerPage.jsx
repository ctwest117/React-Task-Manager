import { useContext } from "react";
import { usePageTitle } from "../hooks/usePageTitle";
import { Tasks } from "../context/TasksContext";
import { TaskList } from "../components/TaskList";
import { Link } from "react-router";

export function ManagerPage() {
  const { tasks } = useContext(Tasks);
  usePageTitle("TaskManager");
  return (
    <>
      <div className="flex flex-col gap-10">
        <Link to="new">New Task</Link>
        <TaskList tasks={tasks} />
      </div>
    </>
  );
}
