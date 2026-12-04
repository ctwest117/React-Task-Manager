import { useParams } from "react-router";
import { usePageTitle } from "../hooks/usePageTitle";
import { Tasks } from "../context/TasksContext";
import { useContext } from "react";
import { TaskForm } from "../components/TaskForm";

export function TaskPage() {
  const { taskId } = useParams();
  const { tasks, dispatch } = useContext(Tasks);
  const task = tasks.find((t) => t.id === taskId);
  usePageTitle("task");
  return (
    <div>
      <TaskForm editedTask={task} />
    </div>
  );
}
