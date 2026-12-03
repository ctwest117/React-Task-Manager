import { useParams } from "react-router";
import { usePageTitle } from "../hooks/usePageTitle";

export function TaskPage() {
  // const {task} = useParams
  usePageTitle("task");
  return <div>Task</div>;
}
