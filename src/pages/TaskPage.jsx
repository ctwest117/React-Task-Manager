import { useParams } from "react-router";
import { changeTitle } from "../effects/changeTitle";

export function TaskPage() {
  // const {task} = useParams
  changeTitle("task");
  return <div>Task</div>;
}
